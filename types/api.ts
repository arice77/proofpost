export type ProofReceiptView = {
  status: 'verified' | 'tampered'
  statusLabel: string
  cid: string
  publishedAtLabel: string
  verifyUrlLabel: string
  gatewayUrlLabel: string
  titleLabel?: string
}

export type PublishPreviewState = {
  canonicalBody: string
  sha256: string | null
  titleError: string | null
  bodyError: string | null
  isValid: boolean
  isHashing: boolean
  normalizationVersion: string
}

export type PublishRequestBody = {
  title: string
  body: string
  authorLabel: string | null
  uploadMode: 'server' | 'delegated-client'
  cid: string | null
  sha256: string | null
  normalization: string
}

export type PublishSuccessResponse = {
  postId: string
  cid: string
  filePath: 'proof.json'
  gatewayUrl: string
  sha256: string
  publishedAt: string
  verifyUrl: string
}

export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'STORACHA_UPLOAD_FAILED'
  | 'DB_WRITE_FAILED'
  | 'CONFIGURATION_ERROR'
  | 'INVALID_JSON'
  | 'INVALID_CID'
  | 'PAYLOAD_NOT_FOUND'
  | 'PAYLOAD_INVALID'
  | 'VERIFICATION_FAILED'
  | 'INVALID_AUDIENCE_DID'
  | 'DELEGATION_FAILED'

export type ApiErrorResponse = {
  error: {
    code: ApiErrorCode
    message: string
  }
}

export type VerifyRequestBody = {
  cid: string
  claimedBody: string
  normalization: string
}

export type VerifyStatus = 'verified' | 'tampered'

export type VerifySuccessResponse = {
  status: VerifyStatus
  cid: string
  publishedAt: string
  title: string
  originalSha256: string
  claimedSha256: string
  gatewayUrl: string
  originalBody?: string
}

export type PostsListItem = {
  id: string
  title: string
  cid: string
  sha256: string
  publishedAt: string
  authorLabel: string | null
}

export type PostsListResponse = {
  items: PostsListItem[]
  nextCursor: string | null
}

export type DelegationSuccessResponse = {
  delegationArchiveBase64: string
  spaceDid: string
  abilities: string[]
  expiresAt: string
}

export const emptyProofReceipt: ProofReceiptView = {
  status: 'verified',
  statusLabel: 'Verified Preview',
  cid: 'bafyplaceholdercidproofpostpreview',
  publishedAtLabel: 'Not published yet',
  verifyUrlLabel: '/verify/bafyplaceholdercidproofpostpreview',
  gatewayUrlLabel: 'https://bafyplaceholdercidproofpostpreview.ipfs.storacha.link/proof.json',
  titleLabel: 'Placeholder proof'
}
