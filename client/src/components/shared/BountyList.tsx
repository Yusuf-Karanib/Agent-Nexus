// components/BountyList.tsx
import { useState } from "react";
import { mockBounties, type Bounty } from "@/data/mockBounties";

// ── Helpers ──────────────────────────────────────────────────

const categoryColors: Record<Bounty["category"], string> = {
  Fitness:      "bg-orange-400/10 text-orange-300 border-orange-400/20",
  "F&B":        "bg-amber-400/10  text-amber-300  border-amber-400/20",
  Retail:       "bg-sky-400/10    text-sky-300    border-sky-400/20",
  "Real Estate":"bg-teal-400/10   text-teal-300   border-teal-400/20",
  Healthcare:   "bg-rose-400/10   text-rose-300   border-rose-400/20",
};

const urgencyDot: Record<Bounty["urgency"], string> = {
  Urgent:   "bg-red-400",
  Standard: "bg-amber-400",
  Flexible: "bg-emerald-400",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ── Sub-components ────────────────────────────────────────────

function BountyCard({ bounty, index }: { bounty: Bounty; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className="bounty-card"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Top row */}
      <div className="card-header">
        <div className="header-left">
          <span className={`category-pill ${categoryColors[bounty.category]}`}>
            {bounty.category}
          </span>
          <span className="urgency-badge">
            <span className={`urgency-dot ${urgencyDot[bounty.urgency]}`} />
            {bounty.urgency}
          </span>
        </div>
        <time className="posted-date">{formatDate(bounty.postedDate)}</time>
      </div>

      {/* Business name */}
      <p className="business-name">{bounty.businessName}</p>

      {/* Title */}
      <h3 className="bounty-title">{bounty.title}</h3>

      {/* Description — truncated by default */}
      <p className={`bounty-description ${expanded ? "expanded" : ""}`}>
        {bounty.description}
      </p>

      {bounty.description.length > 160 && (
        <button
          className="expand-btn"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Show less ↑" : "Read more ↓"}
        </button>
      )}

      {/* Footer */}
      <div className="card-footer">
        <div className="footer-left">
          <span className="meta-item">
            <LocationIcon />
            {bounty.location}
          </span>
          <span className="divider" />
          <span className="meta-item budget">
            <BudgetIcon />
            {bounty.budget}
          </span>
        </div>
        <button className="apply-btn">
          Apply
          <ArrowIcon />
        </button>
      </div>
    </article>
  );
}

// ── Main component ────────────────────────────────────────────

export default function BountyList() {
  const [filter, setFilter] = useState<Bounty["category"] | "All">("All");

  const categories: Array<Bounty["category"] | "All"> = [
    "All", "Fitness", "F&B", "Retail", "Real Estate", "Healthcare",
  ];

  const visible = filter === "All"
    ? mockBounties
    : mockBounties.filter((b) => b.category === filter);

  return (
    <>
      {/* ── Inline styles (avoids Tailwind config dependency) ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        :root {
          --sand:    #e8dcc8;
          --gold:    #c9a84c;
          --gold-dim:#8a6e2f;
          --ink:     #0d0d0f;
          --surface: #141416;
          --panel:   #1c1c1f;
          --border:  #2a2a2e;
          --muted:   #6b6b72;
          --body:    #a8a8b0;
        }

        .bounty-root {
          background: var(--ink);
          min-height: 100vh;
          padding: 56px 24px 80px;
          font-family: 'DM Sans', sans-serif;
          color: var(--sand);
        }

        /* ── Header ── */
        .bounty-header { max-width: 760px; margin: 0 auto 48px; }
        .eyebrow {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 12px;
        }
        .page-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 400;
          line-height: 1.1;
          color: var(--sand);
          margin: 0 0 16px;
        }
        .page-title em { font-style: italic; color: var(--gold); }
        .page-subtitle {
          font-size: 15px;
          color: var(--muted);
          font-weight: 300;
          line-height: 1.6;
          max-width: 520px;
        }

        /* ── Filter bar ── */
        .filter-bar {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          max-width: 760px;
          margin: 0 auto 40px;
        }
        .filter-btn {
          padding: 6px 16px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--muted);
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
          cursor: pointer;
          transition: all .18s ease;
        }
        .filter-btn:hover { border-color: var(--gold-dim); color: var(--sand); }
        .filter-btn.active {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--ink);
          font-weight: 500;
        }

        /* ── Count ── */
        .count-label {
          max-width: 760px;
          margin: 0 auto 20px;
          font-size: 12px;
          color: var(--muted);
          letter-spacing: .04em;
        }
        .count-label strong { color: var(--gold); }

        /* ── Card list ── */
        .bounty-list {
          max-width: 760px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        /* ── Card ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .bounty-card {
          background: var(--panel);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 24px 28px;
          transition: border-color .2s ease, background .2s ease;
          animation: fadeUp .4s ease both;
          position: relative;
          overflow: hidden;
        }
        .bounty-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-dim), transparent);
          opacity: 0;
          transition: opacity .2s ease;
        }
        .bounty-card:hover {
          border-color: #3a3a3f;
          background: #1f1f23;
        }
        .bounty-card:hover::before { opacity: 1; }

        /* header row */
        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
          flex-wrap: wrap;
          gap: 8px;
        }
        .header-left { display: flex; align-items: center; gap: 8px; }

        .category-pill {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: .06em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 999px;
          border: 1px solid;
        }

        .urgency-badge {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          color: var(--muted);
        }
        .urgency-dot {
          width: 6px; height: 6px;
          border-radius: 999px;
          flex-shrink: 0;
        }

        .posted-date {
          font-size: 12px;
          color: var(--muted);
          font-variant-numeric: tabular-nums;
        }

        /* business */
        .business-name {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: .06em;
          text-transform: uppercase;
          color: var(--gold);
          margin: 0 0 6px;
        }

        /* title */
        .bounty-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 20px;
          font-weight: 400;
          color: var(--sand);
          margin: 0 0 12px;
          line-height: 1.25;
        }

        /* description */
        .bounty-description {
          font-size: 14px;
          color: var(--body);
          line-height: 1.7;
          margin: 0 0 4px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          transition: all .25s ease;
        }
        .bounty-description.expanded {
          display: block;
          -webkit-line-clamp: unset;
        }

        .expand-btn {
          background: none;
          border: none;
          font-size: 12px;
          color: var(--gold-dim);
          cursor: pointer;
          padding: 4px 0 12px;
          font-family: 'DM Sans', sans-serif;
          transition: color .15s ease;
        }
        .expand-btn:hover { color: var(--gold); }

        /* footer */
        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          border-top: 1px solid var(--border);
          padding-top: 16px;
          margin-top: 16px;
        }
        .footer-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          color: var(--muted);
        }
        .meta-item svg { flex-shrink: 0; opacity: .7; }
        .meta-item.budget { color: var(--sand); font-weight: 500; }
        .divider {
          width: 1px; height: 14px;
          background: var(--border);
        }

        .apply-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--gold);
          color: var(--ink);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          padding: 8px 18px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: background .15s ease, transform .1s ease;
          flex-shrink: 0;
        }
        .apply-btn:hover { background: #d4b05a; transform: translateY(-1px); }
        .apply-btn:active { transform: translateY(0); }

        /* ── Empty state ── */
        .empty-state {
          max-width: 760px;
          margin: 0 auto;
          text-align: center;
          padding: 60px 0;
          color: var(--muted);
          font-size: 15px;
        }
      `}</style>

      <div className="bounty-root">
        {/* Header */}
        <header className="bounty-header">
          <p className="eyebrow">Active Opportunities · UAE</p>
          <h1 className="page-title">
            Find your next<br /><em>AI Bounty</em>
          </h1>
          <p className="page-subtitle">
            Real businesses across the Emirates are looking for AI agents.
            Browse open briefs, pick your match, and deliver.
          </p>
        </header>

        {/* Filter */}
        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="count-label">
          Showing <strong>{visible.length}</strong> of{" "}
          <strong>{mockBounties.length}</strong> bounties
        </p>

        {/* List */}
        {visible.length > 0 ? (
          <div className="bounty-list">
            {visible.map((bounty, i) => (
              <BountyCard key={bounty.id} bounty={bounty} index={i} />
            ))}
          </div>
        ) : (
          <div className="empty-state">No bounties in this category yet.</div>
        )}
      </div>
    </>
  );
}

// ── Tiny inline SVG icons ─────────────────────────────────────
function LocationIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  );
}
function BudgetIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}