export type PublicEnv = {
  appUrl: string
  maxBodyChars: number
  normalizationVersion: string
  storachaGatewaySubdomainOrigin: string
}

export type ServerEnv = PublicEnv & {
  storachaKey: string
  storachaProof: string
  supabaseUrl: string
  supabaseServiceRoleKey: string
}

function requireEnv(name: string): string {
  const value = process.env[name]

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value
}

export function getPublicEnv(): PublicEnv {
  return {
    appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
    maxBodyChars: Number(process.env.PROOFPOST_MAX_BODY_CHARS ?? 20000),
    normalizationVersion: process.env.PROOFPOST_NORMALIZATION_VERSION ?? 'proofpost-text-v1',
    storachaGatewaySubdomainOrigin:
      process.env.STORACHA_GATEWAY_SUBDOMAIN_ORIGIN ?? 'https://ipfs.storacha.link'
  }
}

export function getServerEnv(): ServerEnv {
  const publicEnv = getPublicEnv()

  return {
    ...publicEnv,
    storachaKey: requireEnv('STORACHA_KEY'),
    storachaProof: requireEnv('STORACHA_PROOF'),
    supabaseUrl: requireEnv('SUPABASE_URL'),
    supabaseServiceRoleKey: requireEnv('SUPABASE_SERVICE_ROLE_KEY')
  }
}
