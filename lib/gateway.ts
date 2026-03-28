export function buildStorachaGatewayUrl(cid: string, filePath = 'proof.json', origin = 'https://ipfs.storacha.link') {
  const trimmedOrigin = origin.replace(/\/+$/g, '')
  const trimmedPath = filePath.replace(/^\/+/g, '')

  return `https://${cid}.${trimmedOrigin.replace(/^https?:\/\//g, '')}/${trimmedPath}`
}
