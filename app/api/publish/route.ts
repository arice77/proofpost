import { NextResponse } from 'next/server'
import { buildStorachaGatewayUrl } from '../../../lib/gateway'
import { buildProofPayload } from '../../../lib/proof-payload'
import { createStorachaServerClient } from '../../../lib/storacha/server-client'
import { createSupabaseServerClient } from '../../../lib/supabase/server'
import { getServerEnv } from '../../../lib/env'
import { validatePublishRequest } from '../../../lib/validators'
import { canonicalizeProofBody } from '../../../lib/canonicalize'
import { sha256Hex } from '../../../lib/hash'
import type { ApiErrorResponse, PublishRequestBody, PublishSuccessResponse } from '../../../types/api'
import type { PostInsert } from '../../../types/db'

export const runtime = 'nodejs'

function errorResponse(code: ApiErrorResponse['error']['code'], message: string, status: number) {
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
    json = (await request.json()) as PublishRequestBody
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

  const validation = validatePublishRequest({
    body: json,
    maxBodyChars: env.maxBodyChars,
    normalizationVersion: env.normalizationVersion
  })

  if (!validation.isValid) {
    return errorResponse('VALIDATION_ERROR', validation.message, 400)
  }

  const { title, body, authorLabel, uploadMode, normalization } = validation.value
  const canonicalBody = canonicalizeProofBody(body)
  const canonicalSha256 = await sha256Hex(canonicalBody)
  const publishedAt = new Date().toISOString()

  let cid = validation.value.cid

  if (uploadMode === 'server') {
    try {
      const payload = await buildProofPayload({
        title,
        body,
        publishedAt,
        normalization,
        appSource: env.appUrl
      })
      const file = new File([JSON.stringify(payload, null, 2)], 'proof.json', {
        type: 'application/json'
      })
      const storacha = await createStorachaServerClient()
      const link = await storacha.uploadDirectory([file])
      cid = link.toString()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Storacha upload failed.'
      return errorResponse('STORACHA_UPLOAD_FAILED', message, 500)
    }
  }

  if (!cid) {
    return errorResponse('VALIDATION_ERROR', 'A CID is required for publish completion.', 400)
  }

  const gatewayUrl = buildStorachaGatewayUrl(cid, 'proof.json', env.storachaGatewaySubdomainOrigin)
  const postInsert: PostInsert = {
    title,
    cid,
    file_path: 'proof.json',
    gateway_url: gatewayUrl,
    sha256: canonicalSha256,
    normalization,
    author_label: authorLabel,
    body_preview: canonicalBody.slice(0, 280),
    body_length: canonicalBody.length,
    upload_mode: uploadMode
  }

  try {
    const supabase = createSupabaseServerClient()
    const { data, error } = await supabase
      .from('posts')
      .insert(postInsert)
      .select('id')
      .single()

    if (error || !data) {
      throw error ?? new Error('Supabase insert returned no row.')
    }

    const response: PublishSuccessResponse = {
      postId: data.id,
      cid,
      filePath: 'proof.json',
      gatewayUrl,
      sha256: canonicalSha256,
      publishedAt,
      verifyUrl: `${env.appUrl.replace(/\/+$/g, '')}/verify/${cid}`
    }

    return NextResponse.json<PublishSuccessResponse>(response, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database write failed.'
    return errorResponse('DB_WRITE_FAILED', message, 500)
  }
}
