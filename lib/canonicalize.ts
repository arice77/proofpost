export function canonicalizeProofBody(input: string): string {
  const unixLineEndings = input.replace(/\r\n?/g, '\n')
  const trimmedLines = unixLineEndings.split('\n').map((line) => line.replace(/\s+$/g, ''))

  while (trimmedLines.length > 0 && trimmedLines[0] === '') {
    trimmedLines.shift()
  }

  while (trimmedLines.length > 0 && trimmedLines[trimmedLines.length - 1] === '') {
    trimmedLines.pop()
  }

  return trimmedLines.join('\n')
}
