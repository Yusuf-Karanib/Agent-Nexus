// pages/AdminDashboard.tsx
// Route: /admin
// ─────────────────────────────────────────────────────────────
// Lists every agent from mockData.ts.
// Admins can: Delete an agent, toggle Featured status.
// Includes stat cards and a role-gate so non-admins see an error.
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import {
  Trash2,
  Star,
  StarOff,
  ShieldAlert,
  LayoutDashboard,
  Users,
  Package,
  TrendingUp,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mockAgents, type MockAgent } from "@/data/mockData";
import {
  MOCK_ADMIN_USER,
  isAdmin,
  ROLE_LABELS,
  ROLE_COLORS,
} from "@/lib/roles";

// ── Swap this for a real auth hook when you add Supabase ──────
const CURRENT_USER = MOCK_ADMIN_USER;

// ── Stat card ─────────────────────────────────────────────────
function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accent: string;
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

// ── Admin agent row ───────────────────────────────────────────
function AgentRow({
  agent,
  onDelete,
  onToggleFeature,
}: {
  agent: MockAgent & { featured: boolean };
  onDelete: (id: string) => void;
  onToggleFeature: (id: string) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div
      className="glass-card rounded-xl px-5 py-4 flex items-center gap-4 flex-wrap
                 group hover:border-white/20 transition-all duration-200"
      data-testid={`admin-row-${agent.id}`}
    >
      {/* Agent info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-0.5">
          <span
            className="text-white font-semibold text-sm truncate"
            data-testid={`admin-agent-name-${agent.id}`}
          >
            {agent.name}
          </span>
          {agent.verified && (
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          )}
          {agent.mcpCompatible && (
            <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10
                             border border-blue-500/20 px-2 py-0.5 rounded-full">
              <Zap className="w-2.5 h-2.5" /> MCP
            </span>
          )}
          {agent.featured && (
            <span className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20
                             px-2 py-0.5 rounded-full">
              ★ Featured
            </span>
          )}
        </div>
        <p className="text-zinc-500 text-xs">
          {agent.creator} · {agent.category} · {agent.sales.toLocaleString()} deployments
        </p>
      </div>

      {/* Price */}
      <span className="text-white font-semibold text-sm hidden sm:block w-20 text-right">
        {agent.price}
      </span>

      {/* Rating */}
      <div className="flex items-center gap-1 hidden sm:flex">
        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
        <span className="text-white text-sm">{agent.rating.toFixed(1)}</span>
      </div>

      {/* Tags */}
      <div className="hidden lg:flex gap-1 flex-wrap max-w-[180px]">
        {agent.tags.slice(0, 2).map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="bg-white/5 text-zinc-400 border-white/5 text-xs font-normal"
          >
            {tag}
          </Badge>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Feature toggle */}
        <button
          onClick={() => onToggleFeature(agent.id)}
          data-testid={`button-feature-${agent.id}`}
          title={agent.featured ? "Remove from featured" : "Mark as featured"}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                      border transition-colors duration-150
                      ${agent.featured
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                        : "bg-white/5 text-zinc-400 border-white/10 hover:text-amber-400 hover:border-amber-500/30"
                      }`}
        >
          {agent.featured
            ? <><StarOff className="w-3 h-3" /> Unfeature</>
            : <><Star    className="w-3 h-3" /> Feature</>
          }
        </button>

        {/* Delete — requires confirm tap */}
        {confirmDelete ? (
          <div className="flex items-center gap-1">
            <button
              onClick={() => onDelete(agent.id)}
              data-testid={`button-delete-confirm-${agent.id}`}
              className="px-3 py-1.5 rounded-lg text-xs font-medium
                         bg-red-500 text-white hover:bg-red-400 transition-colors"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium
                         bg-white/5 text-zinc-400 border border-white/10 hover:text-white"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            data-testid={`button-delete-${agent.id}`}
            title="Delete agent"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                       bg-white/5 text-zinc-400 border border-white/10
                       hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20
                       transition-colors duration-150"
          >
            <Trash2 className="w-3 h-3" />
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function AdminDashboard() {
  // Role gate
  if (!isAdmin(CURRENT_USER)) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="glass-card rounded-2xl p-10 text-center max-w-sm">
          <ShieldAlert className="w-10 h-10 text-red-400 mx-auto mb-4" />
          <h2 className="text-white text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-zinc-400 text-sm">
            You need Admin privileges to view this page.
          </p>
        </div>
      </div>
    );
  }

  // Local state — mirrors what you'd get from Supabase in production
  const [agents, setAgents] = useState<(MockAgent & { featured: boolean })[]>(
    () => mockAgents.map((a) => ({ ...a, featured: a.sales > 500 }))
  );
  const [search, setSearch] = useState("");

  const handleDelete = (id: string) =>
    setAgents((prev) => prev.filter((a) => a.id !== id));

  const handleToggleFeature = (id: string) =>
    setAgents((prev) =>
      prev.map((a) => (a.id === id ? { ...a, featured: !a.featured } : a))
    );

  const filtered = agents.filter((a) => {
    const q = search.toLowerCase();
    return (
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.creator.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  });

  // Stats
  const totalDeployments = agents.reduce((s, a) => s + a.sales, 0);
  const featuredCount    = agents.filter((a) => a.featured).length;
  const mcpCount         = agents.filter((a) => a.mcpCompatible).length;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <LayoutDashboard className="w-5 h-5 text-zinc-400" />
              <span className="text-zinc-400 text-sm">Admin</span>
            </div>
            <h1 className="text-4xl font-bold text-white" data-testid="text-admin-title">
              Admin Dashboard
            </h1>
          </div>

          {/* Current user pill */}
          <div className="flex items-center gap-2 glass-card rounded-full px-4 py-2">
            <div className="w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center">
              <span className="text-red-400 text-xs font-bold">
                {CURRENT_USER.displayName[0]}
              </span>
            </div>
            <div>
              <p className="text-white text-sm font-medium leading-none">
                {CURRENT_USER.displayName}
              </p>
              <span
                className={`text-xs px-1.5 py-0.5 rounded border ${ROLE_COLORS[CURRENT_USER.role]}`}
              >
                {ROLE_LABELS[CURRENT_USER.role]}
              </span>
            </div>
          </div>
        </div>

        {/* ── Stat cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            icon={<Package className="w-5 h-5 text-blue-400" />}
            label="Total Agents"
            value={agents.length}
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
            label="Featured"
            value={featuredCount}
            accent="bg-amber-500/10"
          />
          <StatCard
            icon={<Zap className="w-5 h-5 text-cyan-400" />}
            label="MCP Ready"
            value={mcpCount}
            accent="bg-cyan-500/10"
          />
        </div>

        {/* ── Search ── */}
        <div className="mb-6">
          <input
            data-testid="input-admin-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, creator, or category…"
            className="w-full max-w-md bg-white/5 border border-white/10 rounded-xl
                       px-4 h-11 text-white text-sm placeholder:text-zinc-500
                       focus:outline-none focus:border-white/20"
          />
        </div>

        {/* ── Count ── */}
        <p className="text-zinc-500 text-sm mb-4">
          Showing{" "}
          <span className="text-white font-medium">{filtered.length}</span>{" "}
          of{" "}
          <span className="text-white font-medium">{agents.length}</span> agents
        </p>

        {/* ── Agent rows ── */}
        <div className="flex flex-col gap-2">
          {filtered.length === 0 ? (
            <p className="text-zinc-500 text-center py-16">No agents match your search.</p>
          ) : (
            filtered.map((agent) => (
              <AgentRow
                key={agent.id}
                agent={agent}
                onDelete={handleDelete}
                onToggleFeature={handleToggleFeature}
              />
            ))
          )}
        </div>

        {/* ── Users placeholder ── */}
        <div className="mt-12 glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-zinc-400" />
            <h2 className="text-white font-semibold">User Management</h2>
            <span className="text-xs text-zinc-600 ml-1">— wire to Supabase profiles table</span>
          </div>
          <p className="text-zinc-500 text-sm">
            Connect <code className="text-zinc-300 bg-white/5 px-1.5 py-0.5 rounded text-xs">
              /api/admin/users
            </code> to display and manage registered buyers and sellers here.
          </p>
        </div>

      </div>
    </div>
  );
}