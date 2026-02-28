import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseKey)

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  image: string
  read_time: string
  created_at: string
  slug: string
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  website?: string
  message: string
  created_at: string
}

export interface Activity {
  id: string
  action: string
  created_at: string
}
