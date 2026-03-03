// components/shared/AgentCard.tsx
import {
  ArrowUpRight,
  CheckCircle2,
  Star,
  Zap,
  Code,
  TrendingUp,
  Megaphone,
  Database,
  Palette,
  Shield,
  Truck,
  Scale,
  HandCoins,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { MockAgent } from "@/data/mockData"; // ← your local type, not @shared/schema

// Every category present in mockAgents is covered here.
// Add more entries if you extend mockData later.
const categoryIcons: Record<string, React.ReactNode> = {
  Development: <Code      className="w-10 h-10 text-blue-400"    />,
  Finance:     <TrendingUp className="w-10 h-10 text-emerald-400" />,
  Marketing:   <Megaphone  className="w-10 h-10 text-orange-400"  />,
  "Data Science": <Database className="w-10 h-10 text-purple-400" />,
  Design:      <Palette    className="w-10 h-10 text-pink-400"    />,
  Security:    <Shield     className="w-10 h-10 text-red-400"     />,
  Sales:       <HandCoins  className="w-10 h-10 text-amber-400"   />,  // Dubai Realty, etc.
  Operations:  <Truck      className="w-10 h-10 text-cyan-400"    />,  // Sharjah Logistics
  Legal:       <Scale      className="w-10 h-10 text-violet-400"  />,  // Abu Dhabi Legal Clerk
};

const categoryGradients: Record<string, string> = {
  Development:    "from-blue-500/20   to-blue-900/10",
  Finance:        "from-emerald-500/20 to-emerald-900/10",
  Marketing:      "from-orange-500/20  to-orange-900/10",
  "Data Science": "from-purple-500/20  to-purple-900/10",
  Design:         "from-pink-500/20    to-pink-900/10",
  Security:       "from-red-500/20     to-red-900/10",
  Sales:          "from-amber-500/20   to-amber-900/10",
  Operations:     "from-cyan-500/20    to-cyan-900/10",
  Legal:          "from-violet-500/20  to-violet-900/10",
};

// Fallbacks so unknown categories never crash
const DEFAULT_ICON     = categoryIcons.Development;
const DEFAULT_GRADIENT = categoryGradients.Development;

export function AgentCard({
  name,
  creator,
  description,
  price,
  rating,
  sales,
  tags,
  category,
  mcpCompatible,
  verified,
}: MockAgent) {
  const icon     = categoryIcons[category]     ?? DEFAULT_ICON;
  const gradient = categoryGradients[category] ?? DEFAULT_GRADIENT;
  const slug     = name.toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full cursor-pointer relative"
      data-testid={`card-agent-${slug}`}
    >
      {/* MCP badge */}
      {mcpCompatible && (
        <div className="absolute top-4 right-4 z-10">
          <div
            className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2.5 py-1 rounded-full
                       border border-blue-500/30 flex items-center gap-1.5 backdrop-blur-md"
            data-testid={`badge-mcp-${name}`}
          >
            <Zap className="w-3 h-3" />
            MCP Ready
          </div>
        </div>
      )}

      {/* Category banner */}
      <div
        className={`h-48 overflow-hidden relative flex items-center justify-center p-6
                    bg-gradient-to-br ${gradient}`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-0" />
        <div className="z-10 group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex-1 flex flex-col">

        {/* Name + rating row */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3
              className="text-xl font-semibold text-white mb-1
                         group-hover:text-blue-400 transition-colors line-clamp-1"
              data-testid={`text-agent-name-${name}`}
            >
              {name}
            </h3>
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
              <span>by {creator}</span>
              {verified && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />}
            </div>
          </div>

          <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md shrink-0">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium text-white">{rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2 leading-relaxed flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-white/5 hover:bg-white/10 text-zinc-300 border-white/5 font-normal"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Footer: price + deployments */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
          <div>
            <span className="text-zinc-500 text-xs block mb-0.5">
              {sales.toLocaleString()} deployments
            </span>
            <span className="text-white font-semibold">{price}</span>
          </div>
          <div
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center
                       group-hover:bg-white group-hover:text-black transition-colors"
            data-testid={`button-view-${name}`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

      </div>
    </div>
  );
}