import { NextResponse } from 'next/server'
import { buildStorachaGatewayUrl } from '../../../lib/gateway'
import { getServerEnv } from '../../../lib/env'
import { sha256Hex } from '../../../lib/hash'
import { canonicalizeProofBody } from '../../../lib/canonicalize'
import { validateVerifyRequest } from '../../../lib/validators'
import type { ApiErrorResponse, VerifyRequestBody, VerifySuccessResponse } from '../../../types/api'
import type { ProofPayload } from '../../../types/proof'

export const runtime = 'nodejs'

function errorResponse(
  code: 'INVALID_JSON' | 'CONFIGURATION_ERROR' | 'INVALID_CID' | 'PAYLOAD_NOT_FOUND' | 'PAYLOAD_INVALID' | 'VERIFICATION_FAILED',
  message: string,
  status: number
) {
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

function isProofPayload(value: unknown): value is ProofPayload {
  if (!value || typeof value !== 'object') {
    return false
  }

  const payload = value as Record<string, unknown>
  return (
    typeof payload.title === 'string' &&
    typeof payload.body === 'string' &&
    typeof payload.sha256 === 'string' &&
    typeof payload.normalization === 'string' &&
    typeof payload.publishedAt === 'string'
  )
}

export async function POST(request: Request) {
  let json: unknown

  try {
    json = (await request.json()) as VerifyRequestBody
  } catch {
    return errorResponse('INVALID_JSON', 'Request body must be valid JSON.', 400)
  }

  let env: ReturnType<typeof getServerEnv>

  try {
    env = getServerEnv()
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Server environment is invalid.'
    return errorResponse('CONFIGURATION_ERROR', message, 500)
  }

  const validation = validateVerifyRequest({
    body: json,
    normalizationVersion: env.normalizationVersion
  })

  if (!validation.isValid) {
    return errorResponse('INVALID_CID', validation.message, 400)
  }

  const { cid, claimedBody } = validation.value
  const gatewayUrl = buildStorachaGatewayUrl(cid, 'proof.json', env.storachaGatewaySubdomainOrigin)

  let payloadJson: unknown

  try {
    const response = await fetch(gatewayUrl, {
      cache: 'no-store'
    })

    if (!response.ok) {
      return errorResponse('PAYLOAD_NOT_FOUND', 'This proof could not be found on Storacha.', 404)
    }

    payloadJson = await response.json()
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Verification failed.'
    return errorResponse('VERIFICATION_FAILED', message, 500)
  }

  if (!isProofPayload(payloadJson)) {
    return errorResponse('PAYLOAD_INVALID', 'The original proof payload is invalid.', 500)
  }

  const canonicalClaimedBody = canonicalizeProofBody(claimedBody)
  const claimedSha256 = await sha256Hex(canonicalClaimedBody)
  const status = claimedSha256 === payloadJson.sha256 ? 'verified' : 'tampered'

  const response: VerifySuccessResponse = {
    status,
    cid,
    publishedAt: payloadJson.publishedAt,
    title: payloadJson.title,
    originalSha256: payloadJson.sha256,
    claimedSha256,
    gatewayUrl,
    originalBody: status === 'tampered' ? (payloadJson as { body: string }).body : undefined
  }

  return NextResponse.json<VerifySuccessResponse>(response)
}
