// pages/SellerDashboard.tsx
// Route: /seller
// ─────────────────────────────────────────────────────────────
// Sellers can: see their published agents, submit a new agent listing.
// Non-sellers see a role-gate error.
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import {
  PlusCircle,
  Package,
  TrendingUp,
  Star,
  CheckCircle2,
  Zap,
  ShieldAlert,
  LayoutDashboard,
  Pencil,
  Eye,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mockAgents, type MockAgent } from "@/data/mockData";
import {
  MOCK_SELLER_USER,
  isSeller,
  ROLE_LABELS,
  ROLE_COLORS,
  USER_ROLES,
} from "@/lib/roles";

// ── Swap for real auth hook when you add Supabase ─────────────
const CURRENT_USER = MOCK_SELLER_USER;

// Only show this seller's own agents (matched by creator name as a stand-in for owner_id)
const MY_AGENTS = mockAgents.filter(
  (a) => a.creator === CURRENT_USER.displayName
);

// ── Categories that match AgentCard / mockData ────────────────
const CATEGORIES = [
  "Development", "Finance", "Marketing", "Data Science",
  "Design", "Security", "Sales", "Operations", "Legal",
];

// ── Empty form state ──────────────────────────────────────────
const EMPTY_FORM = {
  name:          "",
  description:   "",
  price:         "",
  category:      CATEGORIES[0],
  tags:          "",          // comma-separated input
  mcpCompatible: false,
};

// ── Stat card (same as AdminDashboard) ───────────────────────
function StatCard({
  icon, label, value, accent,
}: {
  icon: React.ReactNode; label: string; value: string | number; accent: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${accent}`}>
        {icon}
      </div>
      <div>
        <p className="text-zinc-500 text-xs uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-white text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

// ── Agent row for "My Listings" table ────────────────────────
function MyAgentRow({ agent }: { agent: MockAgent }) {
  return (
    <div
      className="glass-card rounded-xl px-5 py-4 flex items-center gap-4 flex-wrap
                 hover:border-white/20 transition-all duration-200"
      data-testid={`seller-row-${agent.id}`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
          <span className="text-white font-semibold text-sm truncate">{agent.name}</span>
          {agent.verified && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
          {agent.mcpCompatible && (
            <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10
                             border border-blue-500/20 px-2 py-0.5 rounded-full">
              <Zap className="w-2.5 h-2.5" /> MCP
            </span>
          )}
        </div>
        <p className="text-zinc-500 text-xs">
          {agent.category} · {agent.sales.toLocaleString()} deployments
        </p>
      </div>

      {/* Tags */}
      <div className="hidden md:flex gap-1 flex-wrap">
        {agent.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} variant="secondary"
            className="bg-white/5 text-zinc-400 border-white/5 text-xs font-normal">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Price + rating */}
      <div className="flex items-center gap-4 text-sm">
        <span className="text-white font-semibold">{agent.price}</span>
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span className="text-white">{agent.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                     bg-white/5 text-zinc-400 border border-white/10
                     hover:text-white hover:border-white/20 transition-colors"
          data-testid={`button-edit-${agent.id}`}
        >
          <Pencil className="w-3 h-3" /> Edit
        </button>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                     bg-white/5 text-zinc-400 border border-white/10
                     hover:text-blue-400 hover:border-blue-500/30 transition-colors"
          data-testid={`button-preview-${agent.id}`}
        >
          <Eye className="w-3 h-3" /> Preview
        </button>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function SellerDashboard() {
  // Role gate — buyers cannot access this page
  if (!isSeller(CURRENT_USER)) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="glass-card rounded-2xl p-10 text-center max-w-sm">
          <ShieldAlert className="w-10 h-10 text-red-400 mx-auto mb-4" />
          <h2 className="text-white text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-zinc-400 text-sm">
            You need a Seller or Admin account to access this dashboard.
          </p>
        </div>
      </div>
    );
  }

  const [myAgents, setMyAgents] = useState<MockAgent[]>(MY_AGENTS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  // Form field helpers
  const setField = <K extends keyof typeof EMPTY_FORM>(
    key: K, value: (typeof EMPTY_FORM)[K]
  ) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAgent: MockAgent = {
      id:            `seller-${Date.now()}`,
      name:          form.name.trim(),
      creator:       CURRENT_USER.displayName,
      description:   form.description.trim(),
      price:         form.price.trim(),
      category:      form.category,
      tags:          form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      mcpCompatible: form.mcpCompatible,
      verified:      false,   // admin must verify new listings
      rating:        0,
      sales:         0,
    };
    setMyAgents((prev) => [newAgent, ...prev]);
    setForm(EMPTY_FORM);
    setShowForm(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const totalDeployments = myAgents.reduce((s, a) => s + a.sales, 0);
  const avgRating =
    myAgents.length > 0
      ? (myAgents.reduce((s, a) => s + a.rating, 0) / myAgents.length).toFixed(1)
      : "—";

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <LayoutDashboard className="w-5 h-5 text-zinc-400" />
              <span className="text-zinc-400 text-sm">Seller</span>
            </div>
            <h1 className="text-4xl font-bold text-white" data-testid="text-seller-title">
              Seller Dashboard
            </h1>
          </div>

          {/* User pill */}
          <div className="flex items-center gap-3 glass-card rounded-full px-4 py-2">
            <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center">
              <span className="text-blue-400 text-xs font-bold">
                {CURRENT_USER.displayName[0]}
              </span>
            </div>
            <div>
              <p className="text-white text-sm font-medium leading-none">
                {CURRENT_USER.displayName}
              </p>
              <span className={`text-xs px-1.5 py-0.5 rounded border ${ROLE_COLORS[CURRENT_USER.role]}`}>
                {ROLE_LABELS[CURRENT_USER.role]}
              </span>
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          <StatCard
            icon={<Package className="w-5 h-5 text-blue-400" />}
            label="My Agents"
            value={myAgents.length}
            accent="bg-blue-500/10"
          />
          <StatCard
            icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
            label="Deployments"
            value={totalDeployments.toLocaleString()}
            accent="bg-emerald-500/10"
          />
          <StatCard
            icon={<Star className="w-5 h-5 text-amber-400" />}
            label="Avg. Rating"
            value={avgRating}
            accent="bg-amber-500/10"
          />
        </div>

        {/* ── Success toast ── */}
        {submitted && (
          <div className="flex items-center gap-3 glass-card border-emerald-500/30
                          bg-emerald-500/5 rounded-xl px-5 py-3 mb-6 text-emerald-400 text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Agent submitted! It will appear in the marketplace once an admin approves it.
          </div>
        )}

        {/* ── List New Agent section ── */}
        <div className="glass-card rounded-2xl overflow-hidden mb-8">
          {/* Section header */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b border-white/10 cursor-pointer"
            onClick={() => setShowForm((v) => !v)}
          >
            <div className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-blue-400" />
              <h2 className="text-white font-semibold">List a New Agent</h2>
            </div>
            <button
              data-testid="button-toggle-form"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              {showForm ? <X className="w-4 h-4" /> : <span className="text-sm text-zinc-400">+ Open</span>}
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-5"
              data-testid="form-new-agent"
            >
              {/* Agent name */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
                  Agent Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="e.g. Dubai Invoice Processor"
                  data-testid="input-agent-name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl
                             px-4 h-11 text-white text-sm placeholder:text-zinc-600
                             focus:outline-none focus:border-white/25"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setField("description", e.target.value)}
                  placeholder="What does your agent do? Who is it for?"
                  data-testid="input-agent-description"
                  className="w-full bg-white/5 border border-white/10 rounded-xl
                             px-4 py-3 text-white text-sm placeholder:text-zinc-600 resize-none
                             focus:outline-none focus:border-white/25"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
                  Price *
                </label>
                <input
                  required
                  value={form.price}
                  onChange={(e) => setField("price", e.target.value)}
                  placeholder='e.g. "Free" or "$99/mo"'
                  data-testid="input-agent-price"
                  className="w-full bg-white/5 border border-white/10 rounded-xl
                             px-4 h-11 text-white text-sm placeholder:text-zinc-600
                             focus:outline-none focus:border-white/25"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
                  Category *
                </label>
                <select
                  required
                  value={form.category}
                  onChange={(e) => setField("category", e.target.value)}
                  data-testid="select-agent-category"
                  className="w-full bg-white/5 border border-white/10 rounded-xl
                             px-4 h-11 text-white text-sm
                             focus:outline-none focus:border-white/25"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} className="bg-zinc-900">{c}</option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
                  Tags <span className="text-zinc-600 normal-case">(comma-separated)</span>
                </label>
                <input
                  value={form.tags}
                  onChange={(e) => setField("tags", e.target.value)}
                  placeholder="WhatsApp, UAE, Automation"
                  data-testid="input-agent-tags"
                  className="w-full bg-white/5 border border-white/10 rounded-xl
                             px-4 h-11 text-white text-sm placeholder:text-zinc-600
                             focus:outline-none focus:border-white/25"
                />
              </div>

              {/* MCP toggle */}
              <div className="md:col-span-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setField("mcpCompatible", !form.mcpCompatible)}
                  data-testid="toggle-mcp"
                  className={`w-10 h-6 rounded-full transition-colors relative ${
                    form.mcpCompatible ? "bg-blue-500" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white
                                transition-transform duration-200 ${
                                  form.mcpCompatible ? "translate-x-4" : "translate-x-0"
                                }`}
                  />
                </button>
                <span className="text-zinc-400 text-sm">
                  MCP Compatible{" "}
                  <span className="text-zinc-600">(Model Context Protocol)</span>
                </span>
              </div>

              {/* Submit */}
              <div className="md:col-span-2 flex gap-3 pt-2">
                <button
                  type="submit"
                  data-testid="button-submit-agent"
                  className="px-6 py-2.5 rounded-xl bg-white text-black text-sm font-semibold
                             hover:bg-zinc-100 transition-colors"
                >
                  Submit for Review
                </button>
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setForm(EMPTY_FORM); }}
                  className="px-6 py-2.5 rounded-xl bg-white/5 text-zinc-400 text-sm
                             border border-white/10 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ── My Listings ── */}
        <div>
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Package className="w-4 h-4 text-zinc-400" />
            My Listings
            <span className="text-zinc-600 text-sm font-normal ml-1">
              ({myAgents.length})
            </span>
          </h2>

          {myAgents.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <p className="text-zinc-500 text-sm mb-3">You haven't listed any agents yet.</p>
              <button
                onClick={() => setShowForm(true)}
                className="text-blue-400 text-sm hover:text-blue-300 transition-colors underline underline-offset-2"
              >
                List your first agent →
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {myAgents.map((agent) => (
                <MyAgentRow key={agent.id} agent={agent} />
              ))}
            </div>
          )}
        </div>

        {/* ── Earnings placeholder ── */}
        <div className="mt-10 glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-zinc-400" />
            <h2 className="text-white font-semibold">Earnings & Payouts</h2>
            <span className="text-xs text-zinc-600 ml-1">— wire to Stripe Connect</span>
          </div>
          <p className="text-zinc-500 text-sm">
            Connect{" "}
            <code className="text-zinc-300 bg-white/5 px-1.5 py-0.5 rounded text-xs">
              /api/seller/earnings
            </code>{" "}
            to display revenue, pending payouts, and transaction history here.
          </p>
        </div>

      </div>
    </div>
  );
}