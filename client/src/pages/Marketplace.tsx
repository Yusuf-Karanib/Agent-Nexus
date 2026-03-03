// pages/Marketplace.tsx  (or app/marketplace/page.tsx — works for both)
import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, Search } from "lucide-react";
import { AgentCard } from "@/components/shared/AgentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockAgents } from "@/data/mockData"; // ← your UAE agents

const PAGE_SIZE = 6; // how many cards to show before "Load More"

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch]                 = useState("");
  const [visibleCount, setVisibleCount]     = useState(PAGE_SIZE);

  // ── Build category pill list from live data ──────────────────
  // This automatically picks up new categories if you extend mockAgents.
  const categories = useMemo(() => {
    const unique = Array.from(new Set(mockAgents.map((a) => a.category)));
    return ["All", ...unique.sort()];
  }, []);

  // ── Filter logic ─────────────────────────────────────────────
  // Both category AND search work independently and together.
  const filteredAgents = useMemo(() => {
    let results = mockAgents;

    // 1. Category filter
    if (activeCategory !== "All") {
      results = results.filter((a) => a.category === activeCategory);
    }

    // 2. Search filter — matches name, creator, description, or any tag
    const q = search.trim().toLowerCase();
    if (q) {
      results = results.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.creator.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return results;
  }, [activeCategory, search]);

  // Reset visible count whenever the filter/search changes
  // so "Load More" always starts fresh after a new query.
  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  const visibleAgents = filteredAgents.slice(0, visibleCount);
  const hasMore       = visibleCount < filteredAgents.length;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">

        {/* ── Page heading ─────────────────────────────────── */}
        <div className="mb-10">
          <h1
            className="text-4xl font-bold text-white mb-4"
            data-testid="text-marketplace-title"
          >
            Agent Marketplace
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Discover autonomous agents built by top UAE developers.
            Ready to deploy into your existing workflows.
          </p>
        </div>

        {/* ── Search + filter bar ───────────────────────────── */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10">

          {/* Search input */}
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <Input
                data-testid="input-search"
                placeholder="Search by name, tag, or creator..."
                className="pl-10 bg-white/5 border-white/10 rounded-xl h-12 text-white
                           placeholder:text-zinc-500 focus-visible:ring-white/20"
                value={search}
                onChange={handleSearchChange}
              />
            </div>

            <Button
              variant="outline"
              className="h-12 border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl"
              data-testid="button-filters"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Category pills — auto-generated from mockAgents */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                data-testid={`button-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => handleCategoryChange(cat)}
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
        </div>

        {/* ── Result count ─────────────────────────────────── */}
        <p className="text-zinc-500 text-sm mb-6">
          Showing{" "}
          <span className="text-white font-medium">{visibleAgents.length}</span>
          {" "}of{" "}
          <span className="text-white font-medium">{filteredAgents.length}</span>
          {" "}agent{filteredAgents.length !== 1 ? "s" : ""}
          {activeCategory !== "All" && (
            <span className="text-zinc-600"> in {activeCategory}</span>
          )}
        </p>

        {/* ── Agent grid ───────────────────────────────────── */}
        {visibleAgents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-zinc-500 text-lg">
              No agents found{search ? ` for "${search}"` : ""}.
            </p>
            <button
              onClick={() => { setSearch(""); setActiveCategory("All"); }}
              className="mt-4 text-sm text-zinc-400 underline underline-offset-2
                         hover:text-white transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleAgents.map((agent) => (
              // Spread all MockAgent fields directly into AgentCard
              <AgentCard key={agent.id} {...agent} />
            ))}
          </div>
        )}

        {/* ── Load More ─────────────────────────────────────── */}
        {hasMore && (
          <div className="mt-12 text-center">
            <Button
              variant="outline"
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
              className="h-12 px-8 border-white/10 bg-transparent hover:bg-white/5
                         text-white rounded-full"
              data-testid="button-load-more"
            >
              Load More Agents ({filteredAgents.length - visibleCount} remaining)
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}