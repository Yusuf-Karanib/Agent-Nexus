// lib/agents.ts
// ─────────────────────────────────────────────────────────────
// Data-fetching helpers for the Agent Marketplace grid.
// Returns Agent objects whose field names match AgentCard props.
// ─────────────────────────────────────────────────────────────

import { createClient } from '@supabase/supabase-js'
import type { Agent, AgentCategory, AgentRow } from './supabaseClient'

function getServerClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )
}

// ─────────────────────────────────────────────────────────────
// Map raw DB row → Agent (handles snake_case → camelCase)
// ─────────────────────────────────────────────────────────────
function rowToAgent(row: AgentRow): Agent {
  const { mcp_compatible, ...rest } = row
  return {
    ...rest,
    mcpCompatible: mcp_compatible,   // ← only field that needs renaming
  }
}

// ─────────────────────────────────────────────────────────────
// Query options
// ─────────────────────────────────────────────────────────────
export interface AgentQueryOptions {
  category?: AgentCategory
  featured?: boolean
  search?: string
  limit?: number
  page?: number
}

export interface AgentsResult {
  agents:     Agent[]
  total:      number
  categories: AgentCategory[]
}

// ─────────────────────────────────────────────────────────────
// Core query — used by all fetching patterns below
// ─────────────────────────────────────────────────────────────
export async function fetchAgents(opts: AgentQueryOptions = {}): Promise<AgentsResult> {
  const supabase = getServerClient()
  const { category, featured, search, limit = 24, page = 0 } = opts

  let query = supabase
    .from('agents')
    .select(
      // Select all columns needed by AgentCard, plus metadata
      `id, created_at, updated_at, owner_id, slug,
       name, creator, description, category, tags,
       price, rating, sales, mcp_compatible, verified,
       thumbnail_url, demo_url, is_published, is_featured`,
      { count: 'exact' }
    )
    .eq('is_published', true)
    .order('is_featured',  { ascending: false })
    .order('sales',        { ascending: false })   // was install_count
    .range(page * limit, page * limit + limit - 1)

  if (category) query = query.eq('category', category)
  if (featured) query = query.eq('is_featured', true)
  if (search)   query = query.textSearch('name, description', search, { type: 'websearch' })

  const { data, error, count } = await query
  if (error) throw new Error(`fetchAgents: ${error.message}`)

  // Distinct categories for filter sidebar — matches AgentCard's categoryIcons keys
  const { data: catRows } = await supabase
    .from('agents')
    .select('category')
    .eq('is_published', true)

  const categories = [
    ...new Set((catRows ?? []).map((r) => r.category as AgentCategory))
  ].sort()

  return {
    agents:     (data ?? []).map((row) => rowToAgent(row as AgentRow)),
    total:      count ?? 0,
    categories,
  }
}


// ─────────────────────────────────────────────────────────────
// A. App Router — async Server Component (Next.js 14+)
//
//   // app/marketplace/page.tsx
//   import { fetchAgents } from '@/lib/agents'
//   export const revalidate = 60
//
//   export default async function MarketplacePage({ searchParams }) {
//     const { agents, total, categories } = await fetchAgents({
//       category: searchParams.category,
//       search:   searchParams.q,
//       page:     searchParams.page ? parseInt(searchParams.page) : 0,
//     })
//     return <AgentGrid agents={agents} total={total} categories={categories} />
//   }
// ─────────────────────────────────────────────────────────────


// ─────────────────────────────────────────────────────────────
// B. Pages Router — getStaticProps with ISR
//    Copy the export into pages/marketplace.tsx:
//
//   export { getStaticPropsForMarketplace as getStaticProps } from '@/lib/agents'
// ─────────────────────────────────────────────────────────────
import type { GetStaticProps } from 'next'

export type MarketplacePageProps = {
  initialAgents: Agent[]
  total:         number
  categories:    AgentCategory[]
}

export const getStaticPropsForMarketplace: GetStaticProps<MarketplacePageProps> = async () => {
  const { agents, total, categories } = await fetchAgents({ limit: 24 })
  return {
    props: { initialAgents: agents, total, categories },
    revalidate: 60,
  }
}


// ─────────────────────────────────────────────────────────────
// C. Pages Router — getServerSideProps (always-fresh, URL-driven)
// ─────────────────────────────────────────────────────────────
import type { GetServerSideProps } from 'next'

export const getServerSidePropsForMarketplace: GetServerSideProps<MarketplacePageProps> = async (ctx) => {
  const category = ctx.query.category as AgentCategory | undefined
  const search   = ctx.query.q    as string | undefined
  const page     = ctx.query.page ? parseInt(ctx.query.page as string, 10) : 0

  const { agents, total, categories } = await fetchAgents({ category, search, page })
  return { props: { initialAgents: agents, total, categories } }
}


// ─────────────────────────────────────────────────────────────
// D. Client-side helper (SWR / React Query)
//    Calls GET /api/agents — see agents.route.ts
// ─────────────────────────────────────────────────────────────
export async function fetchAgentsClient(opts: AgentQueryOptions = {}): Promise<AgentsResult> {
  const params = new URLSearchParams()
  if (opts.category) params.set('category', opts.category)
  if (opts.search)   params.set('q', opts.search)
  if (opts.featured) params.set('featured', 'true')
  if (opts.limit)    params.set('limit', String(opts.limit))
  if (opts.page)     params.set('page',  String(opts.page))

  const res = await fetch(`/api/agents?${params.toString()}`)
  if (!res.ok) throw new Error('Failed to fetch agents')
  return res.json() as Promise<AgentsResult>
}