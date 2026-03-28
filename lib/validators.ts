type DraftValidationInput = {
  title: string
  body: string
  maxBodyChars: number
}

export type DraftValidationResult = {
  isValid: boolean
  titleError: string | null
  bodyError: string | null
}

type PublishRequestValidationInput = {
  body: unknown
  maxBodyChars: number
  normalizationVersion: string
}

export type PublishRequestValidationResult =
  | {
      isValid: true
      value: {
        title: string
        body: string
        authorLabel: string | null
        uploadMode: 'server' | 'delegated-client'
        cid: string | null
        sha256: string | null
        normalization: string
      }
    }
  | {
      isValid: false
      message: string
    }

export function isLikelyCid(value: string): boolean {
  return /^(bafy|bafk|Qm)[a-zA-Z0-9]+$/.test(value.trim())
}

export function validateDraftInput(input: DraftValidationInput): DraftValidationResult {
  const title = input.title.trim()
  const body = input.body

  if (!title) {
    return {
      isValid: false,
      titleError: 'Title is required.',
      bodyError: null
    }
  }

  if (!body.trim()) {
    return {
      isValid: false,
      titleError: null,
      bodyError: 'Body is required.'
    }
  }

  if (body.length > input.maxBodyChars) {
    return {
      isValid: false,
      titleError: null,
      bodyError: `Body must stay under ${input.maxBodyChars.toLocaleString()} characters.`
    }
  }

  return {
    isValid: true,
    titleError: null,
    bodyError: null
  }
}

export function validatePublishRequest(
  input: PublishRequestValidationInput
): PublishRequestValidationResult {
  if (!input.body || typeof input.body !== 'object') {
    return {
      isValid: false,
      message: 'Request body must be a JSON object.'
    }
  }

  const payload = input.body as Record<string, unknown>
  const title = typeof payload.title === 'string' ? payload.title : ''
  const body = typeof payload.body === 'string' ? payload.body : ''
  const uploadMode = payload.uploadMode === 'delegated-client' ? 'delegated-client' : 'server'
  const cid = typeof payload.cid === 'string' ? payload.cid : null
  const sha256 = typeof payload.sha256 === 'string' ? payload.sha256 : null
  const normalization = typeof payload.normalization === 'string' ? payload.normalization : ''
  const authorLabel = typeof payload.authorLabel === 'string' ? payload.authorLabel.trim() : null

  const draftValidation = validateDraftInput({
    title,
    body,
    maxBodyChars: input.maxBodyChars
  })

  if (!draftValidation.isValid) {
    return {
      isValid: false,
      message: draftValidation.titleError ?? draftValidation.bodyError ?? 'Invalid publish request.'
    }
  }

  if (normalization !== input.normalizationVersion) {
    return {
      isValid: false,
      message: `Normalization must be ${input.normalizationVersion}.`
    }
  }

  if (uploadMode === 'delegated-client' && (!cid || !sha256)) {
    return {
      isValid: false,
      message: 'Delegated client uploads must include both cid and sha256.'
    }
  }

  return {
    isValid: true,
    value: {
      title: title.trim(),
      body,
      authorLabel,
      uploadMode,
      cid,
      sha256,
      normalization
    }
  }
}

export function validateVerifyRequest(input: {
  body: unknown
  normalizationVersion: string
}):
  | {
      isValid: true
      value: {
        cid: string
        claimedBody: string
        normalization: string
      }
    }
  | {
      isValid: false
      message: string
    } {
  if (!input.body || typeof input.body !== 'object') {
    return {
      isValid: false,
      message: 'Request body must be a JSON object.'
    }
  }

  const payload = input.body as Record<string, unknown>
  const cid = typeof payload.cid === 'string' ? payload.cid.trim() : ''
  const claimedBody = typeof payload.claimedBody === 'string' ? payload.claimedBody : ''
  const normalization = typeof payload.normalization === 'string' ? payload.normalization : ''

  if (!cid || !isLikelyCid(cid)) {
    return {
      isValid: false,
      message: 'CID is invalid.'
    }
  }

  if (normalization !== input.normalizationVersion) {
    return {
      isValid: false,
      message: `Normalization must be ${input.normalizationVersion}.`
    }
  }

  if (!claimedBody.trim()) {
    return {
      isValid: false,
      message: 'Claimed body is required.'
    }
  }

  return {
    isValid: true,
    value: {
      cid,
      claimedBody,
      normalization
    }
  }
}
