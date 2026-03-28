import { createClient } from '@supabase/supabase-js'
import { getServerEnv } from '../env'

export function createSupabaseServerClient() {
  const env = getServerEnv()

  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}
