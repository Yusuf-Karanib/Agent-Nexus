import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { AgentCard } from "@/components/shared/AgentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockAgents } from "@/data/mockData";

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  
  const categories = useMemo(() => {
    const cats = Array.from(new Set(mockAgents.map(a => a.category)));
    return ["All", ...cats.sort()];
  }, []);

  const filteredAgents = useMemo(() => {
    let results = mockAgents;

    if (activeCategory !== "All") {
      results = results.filter(a => a.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.creator.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    return results;
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-4" data-testid="text-marketplace-title">Agent Marketplace</h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Discover thousands of autonomous agents built by top developers. Ready to deploy into your existing workflows.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-10">
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1 max-w-md">
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <Input 
                data-testid="input-search"
                placeholder="Search agents by name, tag, or creator..." 
                className="pl-10 bg-white/5 border-white/10 rounded-xl h-12 text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl" data-testid="button-filters">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                data-testid={`button-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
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

        {filteredAgents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-zinc-500 text-lg">No agents found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map(agent => (
              <AgentCard key={agent.id} {...agent} />
            ))}
          </div>
        )}
        
        <div className="mt-12 text-center">
          <Button variant="outline" className="h-12 px-8 border-white/10 bg-transparent hover:bg-white/5 text-white rounded-full" data-testid="button-load-more">
            Load More Agents
          </Button>
        </div>

      </div>
    </div>
  );
}