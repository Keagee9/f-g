import { createClient } from "@supabase/supabase-js"
import type { SupabaseClient } from "@supabase/supabase-js"

let supabaseClient: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient | null {
  if (supabaseClient) {
    return supabaseClient
  }

  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

  // --- Debugging Logs ---
  console.log("Attempting to initialize Supabase client...")
  console.log("SUPABASE_URL is:", supabaseUrl ? "SET" : "NOT SET")
  console.log("SUPABASE_ANON_KEY is:", supabaseAnonKey ? "SET" : "NOT SET")
  // --- End Debugging Logs ---

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error(
      "Supabase environment variables are missing. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your Vercel project settings.",
    )
    return null
  }

  supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
    },
  })
  return supabaseClient
}

// Create a service role client for admin operations (if needed)
export function getSupabaseServiceClient(): SupabaseClient | null {
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("Supabase service role environment variables are missing.")
    return null
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
