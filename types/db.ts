export type PostRecord = {
  id: string
  title: string
  cid: string
  file_path: string
  gateway_url: string
  sha256: string
  normalization: string
  author_label: string | null
  body_preview: string
  body_length: number
  upload_mode: 'server' | 'delegated-client'
  created_at: string
}

export type PostInsert = Omit<PostRecord, 'id' | 'created_at'>
