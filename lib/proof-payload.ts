import { canonicalizeProofBody } from './canonicalize'
import { sha256Hex } from './hash'
import type { ProofPayload } from '../types/proof'

type BuildProofPayloadInput = {
  title: string
  body: string
  publishedAt: string
  normalization: string
  appSource: string
}

export async function buildProofPayload(input: BuildProofPayloadInput): Promise<ProofPayload> {
  const canonicalBody = canonicalizeProofBody(input.body)
  const sha256 = await sha256Hex(canonicalBody)

  return {
    version: 1,
    title: input.title.trim(),
    body: canonicalBody,
    sha256,
    normalization: input.normalization,
    publishedAt: input.publishedAt,
    app: {
      name: 'ProofPost',
      source: input.appSource
    }
  }
}
