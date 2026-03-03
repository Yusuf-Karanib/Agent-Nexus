// components/shared/BountyList.tsx
import { useState, useMemo } from "react";
import {
  MapPin,
  DollarSign,
  CalendarDays,
  ArrowUpRight,
  Briefcase,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mockBounties, type Bounty } from "@/data/mockBounties";

// ── Urgency config ────────────────────────────────────────────
const urgencyStyles: Record<Bounty["urgency"], string> = {
  Urgent:   "bg-red-500/10   text-red-400   border-red-500/20",
  Standard: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Flexible: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const urgencyDot: Record<Bounty["urgency"], string> = {
  Urgent:   "bg-red-400",
  Standard: "bg-amber-400",
  Flexible: "bg-emerald-400",
};

// ── Category badge colours — reuse your existing category palette ──
const categoryStyles: Record<string, string> = {
  Sales:      "bg-amber-500/10  text-amber-300  border-amber-500/20",
  Operations: "bg-cyan-500/10   text-cyan-300   border-cyan-500/20",
  Legal:      "bg-violet-500/10 text-violet-300 border-violet-500/20",
  Marketing:  "bg-orange-500/10 text-orange-300 border-orange-500/20",
  Finance:    "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Development:"bg-blue-500/10   text-blue-300   border-blue-500/20",
};
const DEFAULT_CATEGORY_STYLE = "bg-white/5 text-zinc-300 border-white/10";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ── Single bounty card ────────────────────────────────────────
function BountyCard({ bounty }: { bounty: Bounty }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = bounty.description.length > 120;

  return (
    <div
      className="glass-card rounded-2xl p-5 flex flex-col gap-4 cursor-pointer
                 group hover:border-white/20 transition-all duration-200"
      data-testid={`card-bounty-${bounty.id}`}
    >
      {/* ── Top row: category + urgency + date ── */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          {/* Category badge */}
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full border
                        ${categoryStyles[bounty.category] ?? DEFAULT_CATEGORY_STYLE}`}
          >
            {bounty.category}
          </span>

          {/* Urgency badge */}
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full border
                        flex items-center gap-1.5
                        ${urgencyStyles[bounty.urgency]}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${urgencyDot[bounty.urgency]}`} />
            {bounty.urgency}
          </span>
        </div>

        {/* Posted date */}
        <div className="flex items-center gap-1 text-zinc-500 text-xs">
          <CalendarDays className="w-3 h-3" />
          {formatDate(bounty.postedDate)}
        </div>
      </div>

      {/* ── Business name ── */}
      <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
        <Briefcase className="w-3.5 h-3.5 shrink-0" />
        <span>{bounty.businessName}</span>
      </div>

      {/* ── Title ── */}
      <h3
        className="text-lg font-semibold text-white leading-snug
                   group-hover:text-blue-400 transition-colors"
        data-testid={`text-bounty-title-${bounty.id}`}
      >
        {bounty.title}
      </h3>

      {/* ── Description (expandable) ── */}
      <div>
        <p
          className={`text-zinc-400 text-sm leading-relaxed transition-all
                      ${!expanded && isLong ? "line-clamp-2" : ""}`}
        >
          {bounty.description}
        </p>
        {isLong && (
          <button
            onClick={(e) => { e.stopPropagation(); setExpanded((v) => !v); }}
            className="text-xs text-zinc-500 hover:text-white mt-1 transition-colors"
          >
            {expanded ? "Show less ↑" : "Read more ↓"}
          </button>
        )}
      </div>

      {/* ── Footer: location + budget + CTA ── */}
      <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-auto">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-zinc-500 text-xs">
            <MapPin className="w-3 h-3 shrink-0" />
            <span>{bounty.location}</span>
          </div>
          <div className="flex items-center gap-1 text-white text-sm font-semibold">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{bounty.budget}</span>
          </div>
        </div>

        {/* Apply button — same arrow style as AgentCard */}
        <button
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium
                     bg-white/5 text-zinc-300 border border-white/10
                     hover:bg-white hover:text-black transition-colors duration-200"
          data-testid={`button-apply-${bounty.id}`}
        >
          Apply
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

// ── Main BountyList component ─────────────────────────────────
export default function BountyList() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeUrgency, setActiveUrgency]   = useState("All");

  // Build category list dynamically from data (same pattern as Marketplace.tsx)
  const categories = useMemo(() => {
    const unique = Array.from(new Set(mockBounties.map((b) => b.category)));
    return ["All", ...unique.sort()];
  }, []);

  const urgencies: Array<Bounty["urgency"] | "All"> = [
    "All", "Urgent", "Standard", "Flexible",
  ];

  // Filter logic — mirrors Marketplace.tsx exactly
  const filtered = useMemo(() => {
    return mockBounties.filter((b) => {
      const catMatch = activeCategory === "All" || b.category === activeCategory;
      const urgMatch = activeUrgency  === "All" || b.urgency  === activeUrgency;
      return catMatch && urgMatch;
    });
  }, [activeCategory, activeUrgency]);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">

        {/* ── Page heading ── */}
        <div className="mb-10">
          <h1
            className="text-4xl font-bold text-white mb-4"
            data-testid="text-bountyboard-title"
          >
            Bounty Board
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            UAE businesses are posting live briefs. Pick a bounty, build the
            agent, and get paid.
          </p>
        </div>

        {/* ── Filters ── */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Category pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`button-bounty-cat-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                            transition-colors ${
                              activeCategory === cat
                                ? "bg-white text-black"
                                : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                            }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Urgency pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {urgencies.map((u) => (
              <button
                key={u}
                onClick={() => setActiveUrgency(u)}
                data-testid={`button-bounty-urgency-${u.toLowerCase()}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                            transition-colors ${
                              activeUrgency === u
                                ? "bg-white text-black"
                                : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                            }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* ── Result count ── */}
        <p className="text-zinc-500 text-sm mb-6">
          Showing{" "}
          <span className="text-white font-medium">{filtered.length}</span>
          {" "}of{" "}
          <span className="text-white font-medium">{mockBounties.length}</span>
          {" "}bounties
        </p>

        {/* ── Bounty list ── */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-zinc-500 text-lg">No bounties match your filters.</p>
            <button
              onClick={() => { setActiveCategory("All"); setActiveUrgency("All"); }}
              className="mt-4 text-sm text-zinc-400 underline underline-offset-2
                         hover:text-white transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((bounty) => (
              <BountyCard key={bounty.id} bounty={bounty} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}