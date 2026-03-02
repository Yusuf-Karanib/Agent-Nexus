// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnon) {
  throw new Error(
    'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. ' +
    'Add them to your .env.local file.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnon)

// ─────────────────────────────────────────────────────────────
// Agent — field names match AgentCard props 1-to-1
// The Supabase client maps snake_case DB columns to camelCase
// automatically when you use the generated types below.
// ─────────────────────────────────────────────────────────────

// These are the exact values used in categoryIcons / categoryGradients
export type AgentCategory =
  | 'Development'
  | 'Finance'
  | 'Marketing'
  | 'Data Science'
  | 'Design'
  | 'Security'

export interface Agent {
  // Internal / metadata fields (not rendered by AgentCard directly)
  id:           string
  created_at:   string
  updated_at:   string
  owner_id:     string
  slug:         string
  thumbnail_url: string | null
  demo_url:      string | null
  is_published:  boolean
  is_featured:   boolean

  // ── Fields used directly by AgentCard ──────────────────────
  name:          string       // AgentCard: name
  creator:       string       // AgentCard: creator
  description:   string       // AgentCard: description
  category:      AgentCategory // AgentCard: category
  tags:          string[]     // AgentCard: tags
  price:         string       // AgentCard: price  — e.g. "Free", "$9/mo"
  rating:        number       // AgentCard: rating — 0.00–5.00
  sales:         number       // AgentCard: sales  — deployment count

  // Snake_case in DB, camelCase in TS (Supabase JS client handles the mapping
  // when you use the generated Database type; see note below)
  mcpCompatible: boolean      // AgentCard: mcpCompatible  ← DB col: mcp_compatible
  verified:      boolean      // AgentCard: verified
}

// ─────────────────────────────────────────────────────────────
// NOTE: Supabase's JS client does NOT auto-convert snake_case →
// camelCase by default. The fetchAgents() function in agents.ts
// manually maps mcp_compatible → mcpCompatible after the query.
// ─────────────────────────────────────────────────────────────

// Raw DB row shape returned by Supabase before mapping
export interface AgentRow extends Omit<Agent, 'mcpCompatible'> {
  mcp_compatible: boolean
}

// ─────────────────────────────────────────────────────────────
// Bounty
// ─────────────────────────────────────────────────────────────
export type BountyStatus = 'open' | 'in_progress' | 'fulfilled' | 'cancelled'

export interface Bounty {
  id:               string
  created_at:       string
  updated_at:       string
  poster_id:        string
  title:            string
  description:      string
  category:         AgentCategory
  tags:             string[]
  reward_cents:     number
  currency:         string
  status:           BountyStatus
  deadline:         string | null
  match_email_sent: boolean
  poster?:          Profile
}

// ─────────────────────────────────────────────────────────────
// Profile
// ─────────────────────────────────────────────────────────────
export type UserRole = 'builder' | 'business'

export interface Profile {
  id:           string
  created_at:   string
  updated_at:   string
  display_name: string
  avatar_url:   string | null
  website:      string | null
  bio:          string | null
  role:         UserRole
  email:        string
}

// ─────────────────────────────────────────────────────────────
// Auth helpers
// ─────────────────────────────────────────────────────────────
export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function getCurrentProfile(): Promise<Profile | null> {
  const user = await getCurrentUser()
  if (!user) return null
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()
  if (error) { console.error('getCurrentProfile:', error.message); return null }
  return data as Profile
}