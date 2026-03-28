import { NextResponse } from 'next/server'
import * as Ed25519 from '@ucanto/principal/ed25519'
import { STORACHA_DELEGATION_AUDIENCE_META, STORACHA_UPLOAD_DELEGATION_ABILITIES } from '../../../../lib/storacha/abilities'
import { createStorachaServerClient } from '../../../../lib/storacha/server-client'
import type { ApiErrorResponse, DelegationSuccessResponse } from '../../../../types/api'

export const runtime = 'nodejs'

function errorResponse(code: 'INVALID_AUDIENCE_DID' | 'DELEGATION_FAILED' | 'INVALID_JSON', message: string, status: number) {
  return NextResponse.json<ApiErrorResponse>(
    {
      error: {
        code,
        message
      }
    },
    { status }
  )
}

export async function POST(request: Request) {
  let json: unknown

  try {
    json = await request.json()
  } catch {
    return errorResponse('INVALID_JSON', 'Request body must be valid JSON.', 400)
  }

  const audienceDid = typeof (json as { audienceDid?: unknown })?.audienceDid === 'string'
    ? (json as { audienceDid: string }).audienceDid.trim()
    : ''

  if (!audienceDid) {
    return errorResponse('INVALID_AUDIENCE_DID', 'Audience DID is required.', 400)
  }

  let audience: ReturnType<typeof Ed25519.Verifier.parse>

  try {
    audience = Ed25519.Verifier.parse(audienceDid)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Audience DID is invalid.'
    return errorResponse('INVALID_AUDIENCE_DID', message, 400)
  }

  try {
    const client = await createStorachaServerClient()
    const delegation = await client.createDelegation(audience, [...STORACHA_UPLOAD_DELEGATION_ABILITIES], {
      audienceMeta: STORACHA_DELEGATION_AUDIENCE_META,
      expiration: Math.floor(Date.now() / 1000) + 60 * 60 * 24
    })
    const archived = await delegation.archive()

    if (archived.error) {
      throw archived.error
    }

    const currentSpace = client.currentSpace()

    if (!currentSpace) {
      throw new Error('Missing current Storacha space.')
    }

    const response: DelegationSuccessResponse = {
      delegationArchiveBase64: Buffer.from(archived.ok).toString('base64'),
      spaceDid: currentSpace.did(),
      abilities: [...STORACHA_UPLOAD_DELEGATION_ABILITIES],
      expiresAt: new Date((Math.floor(Date.now() / 1000) + 60 * 60 * 24) * 1000).toISOString()
    }

    return NextResponse.json<DelegationSuccessResponse>(response)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Delegation failed.'
    return errorResponse('DELEGATION_FAILED', message, 500)
  }
}
