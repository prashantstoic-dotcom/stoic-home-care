import { createClient } from '@supabase/supabase-js'

// Enterprise Next.js + Supabase Connection
// This client is used to fetch data for Programmatic SEO pages (Millions of rows).
// We use environment variables so Keys are never exposed to the public.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
