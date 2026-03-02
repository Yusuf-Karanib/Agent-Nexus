// app/api/agents/route.ts
// GET /api/agents?category=Finance&q=search&page=0&limit=24
// Used by fetchAgentsClient() for client-side filtering.

import { NextRequest, NextResponse } from 'next/server'
import { fetchAgents } from '@/lib/agents'
import type { AgentCategory } from '@/lib/supabaseClient'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)

    const result = await fetchAgents({
      category: (searchParams.get('category') ?? undefined) as AgentCategory | undefined,
      search:   searchParams.get('q')        ?? undefined,
      featured: searchParams.get('featured') === 'true',
      limit:    searchParams.get('limit')  ? parseInt(searchParams.get('limit')!, 10) : 24,
      page:     searchParams.get('page')   ? parseInt(searchParams.get('page')!,  10) : 0,
    })

    return NextResponse.json(result, {
      headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
    })
  } catch (err: unknown) {
    console.error('/api/agents error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 },
    )
  }
}