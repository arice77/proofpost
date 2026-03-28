export type ProofStatus = 'verified' | 'tampered'

export type NormalizationVersion = 'proofpost-text-v1'

export type ProofPayload = {
  version: number
  title: string
  body: string
  sha256: string
  normalization: NormalizationVersion | string
  publishedAt: string
  app: {
    name: string
    source: string
  }
}
