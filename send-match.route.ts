// app/api/send-match/route.ts
// ─────────────────────────────────────────────────────────────
// Called when a business posts a new Bounty.
// Finds all published agents in the same category and emails
// their creators via Resend. Marks bounty.match_email_sent = true.
//
// Required env vars:
//   RESEND_API_KEY
//   EMAIL_FROM              — verified Resend sender address
//   SUPABASE_SERVICE_KEY    — Service Role key (server-only, bypasses RLS)
//   NEXT_PUBLIC_APP_URL     — e.g. https://yourmarketplace.com
// ─────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'
import type { AgentRow, Bounty, Profile } from '@/lib/supabaseClient'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!,
)

const resend = new Resend(process.env.RESEND_API_KEY!)
const FROM   = process.env.EMAIL_FROM ?? 'noreply@agentmarketplace.com'

// ─────────────────────────────────────────────────────────────
// POST /api/send-match
// Body: { bountyId: string }
// ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body     = await req.json()
    const bountyId = body?.bountyId as string | undefined

    if (!bountyId) {
      return NextResponse.json({ error: 'bountyId is required' }, { status: 400 })
    }

    // ── 1. Fetch the bounty ──────────────────────────────────
    const { data: bounty, error: bountyErr } = await supabaseAdmin
      .from('bounties')
      .select('*, poster:profiles!poster_id(*)')
      .eq('id', bountyId)
      .single()

    if (bountyErr || !bounty) {
      return NextResponse.json({ error: 'Bounty not found' }, { status: 404 })
    }

    const typedBounty = bounty as Bounty & { poster: Profile }

    if (typedBounty.match_email_sent) {
      return NextResponse.json({ message: 'Match email already sent for this bounty.' })
    }

    // ── 2. Find matching agents ──────────────────────────────
    // Select only columns used for email — note: creator (not owner join)
    const { data: agents, error: agentErr } = await supabaseAdmin
      .from('agents')
      .select(`
        id, name, creator, slug, category,
        mcp_compatible, verified, owner_id,
        owner:profiles!owner_id(display_name, email)
      `)
      .eq('category', typedBounty.category)
      .eq('is_published', true)

    if (agentErr) throw agentErr

    type AgentWithOwner = Pick<AgentRow, 'id' | 'name' | 'creator' | 'slug' | 'category'> & {
      owner: Pick<Profile, 'display_name' | 'email'>
    }

    const typedAgents = (agents ?? []) as AgentWithOwner[]

    if (typedAgents.length === 0) {
      return NextResponse.json({ message: 'No matching agents found.', sent: 0 })
    }

    // ── 3. Build + send batch emails ─────────────────────────
    const emails = typedAgents.map((agent) => ({
      from:    FROM,
      to:      agent.owner.email,
      subject: `💼 New bounty matches your agent "${agent.name}"`,
      html:    buildEmailHtml({ agent, bounty: typedBounty }),
    }))

    const BATCH = 100
    let totalSent = 0
    for (let i = 0; i < emails.length; i += BATCH) {
      const { error: sendErr } = await resend.batch.send(emails.slice(i, i + BATCH))
      if (sendErr) console.error('Resend batch error:', sendErr)
      else totalSent += Math.min(BATCH, emails.length - i)
    }

    // ── 4. Mark bounty as notified (idempotency guard) ───────
    await supabaseAdmin
      .from('bounties')
      .update({ match_email_sent: true })
      .eq('id', bountyId)

    return NextResponse.json({ message: 'Match emails sent.', sent: totalSent, total: typedAgents.length })

  } catch (err: unknown) {
    console.error('/api/send-match error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 },
    )
  }
}

// ─────────────────────────────────────────────────────────────
// Email template — uses agent.name and agent.creator
// matching the AgentCard display exactly
// ─────────────────────────────────────────────────────────────
type EmailAgent = {
  name:    string
  creator: string
  slug:    string
  owner:   { display_name: string; email: string }
}

function buildEmailHtml({
  agent,
  bounty,
}: {
  agent:  EmailAgent
  bounty: Bounty & { poster: Profile }
}): string {
  const reward   = bounty.reward_cents > 0
    ? `$${(bounty.reward_cents / 100).toFixed(2)}`
    : 'Unspecified'
  const deadline = bounty.deadline
    ? new Date(bounty.deadline).toLocaleDateString('en-US', { dateStyle: 'long' })
    : 'No deadline'
  const bountyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/bounties/${bounty.id}`
  const agentUrl  = `${process.env.NEXT_PUBLIC_APP_URL}/agents/${agent.slug}`

  return /* html */`
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/></head>
<body style="margin:0;padding:0;background:#0f0f11;font-family:'Segoe UI',system-ui,sans-serif;color:#e4e4e7;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f0f11;padding:40px 16px;">
    <tr><td align="center">
      <table width="100%" style="max-width:560px;background:#18181b;border-radius:16px;border:1px solid #27272a;overflow:hidden;">

        <tr>
          <td style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:32px 32px 24px;text-align:center;">
            <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;color:#c4b5fd;text-transform:uppercase;">Agent Marketplace</p>
            <h1 style="margin:8px 0 0;font-size:24px;font-weight:700;color:#fff;">New Bounty Match 🎯</h1>
          </td>
        </tr>

        <tr><td style="padding:32px;">
          <p style="margin:0 0 20px;font-size:15px;color:#a1a1aa;line-height:1.6;">
            Hi <strong style="color:#e4e4e7;">${agent.owner.display_name}</strong>,<br/>
            A business posted a bounty that matches your agent
            <a href="${agentUrl}" style="color:#818cf8;text-decoration:none;"><strong>${agent.name}</strong></a>
            by <em>${agent.creator}</em>.
          </p>

          <table width="100%" cellpadding="0" cellspacing="0"
                 style="background:#09090b;border:1px solid #27272a;border-radius:12px;margin-bottom:24px;">
            <tr><td style="padding:20px 24px;">
              <p style="margin:0 0 4px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#6366f1;">Bounty</p>
              <h2 style="margin:0 0 12px;font-size:18px;font-weight:700;color:#f4f4f5;">${bounty.title}</h2>
              <p style="margin:0 0 16px;font-size:14px;color:#71717a;line-height:1.6;">
                ${bounty.description.slice(0, 200)}${bounty.description.length > 200 ? '…' : ''}
              </p>
              <table cellpadding="0" cellspacing="0"><tr>
                <td style="padding-right:24px;">
                  <p style="margin:0;font-size:11px;color:#71717a;text-transform:uppercase;letter-spacing:.05em;">Reward</p>
                  <p style="margin:4px 0 0;font-size:16px;font-weight:700;color:#34d399;">${reward}</p>
                </td>
                <td style="padding-right:24px;">
                  <p style="margin:0;font-size:11px;color:#71717a;text-transform:uppercase;letter-spacing:.05em;">Category</p>
                  <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#e4e4e7;">${bounty.category}</p>
                </td>
                <td>
                  <p style="margin:0;font-size:11px;color:#71717a;text-transform:uppercase;letter-spacing:.05em;">Deadline</p>
                  <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#e4e4e7;">${deadline}</p>
                </td>
              </tr></table>
            </td></tr>
          </table>

          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center">
              <a href="${bountyUrl}"
                 style="display:inline-block;background:#4f46e5;color:#fff;font-size:14px;
                        font-weight:600;text-decoration:none;padding:12px 32px;border-radius:8px;">
                View Bounty →
              </a>
            </td></tr>
          </table>

          <p style="margin:24px 0 0;font-size:13px;color:#52525b;text-align:center;
                     border-top:1px solid #27272a;padding-top:20px;">
            You received this because you have a published agent in <strong style="color:#71717a;">${bounty.category}</strong>.
            <br/>Posted by <strong style="color:#71717a;">${bounty.poster.display_name}</strong>.
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`.trim()
}