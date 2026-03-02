import { useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { AgentCard } from "@/components/shared/AgentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import agent1 from "@/assets/images/agent-1.png";
import agent2 from "@/assets/images/agent-2.png";
import agent3 from "@/assets/images/agent-3.png";

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const categories = ["All", "Development", "Finance", "Marketing", "Data Science", "Design"];

  // Mock data expanded
  const agents = [
    {
      id: "1",
      name: "DevX Developer AI",
      creator: "Nexus Labs",
      description: "Autonomous coding agent capable of full-stack development, debugging, and code review.",
      price: "$299/mo",
      rating: 4.9,
      sales: 1240,
      image: agent1,
      tags: ["Development", "TypeScript"],
      mcpCompatible: true,
      verified: true
    },
    {
      id: "2",
      name: "QuantTrader Pro",
      creator: "AlgoTech",
      description: "Advanced financial analysis agent. Processes market data in real-time.",
      price: "$499/mo",
      rating: 4.8,
      sales: 856,
      image: agent2,
      tags: ["Finance", "Analysis"],
      mcpCompatible: true,
      verified: true
    },
    {
      id: "3",
      name: "AutoMarketer 2.0",
      creator: "GrowthAI",
      description: "End-to-end campaign manager. Generates copy and optimizes ad spend.",
      price: "$149/mo",
      rating: 4.7,
      sales: 3200,
      image: agent3,
      tags: ["Marketing", "SEO"],
      mcpCompatible: false,
      verified: true
    },
    {
      id: "4",
      name: "DataMiner AI",
      creator: "DataStruct",
      description: "Extracts and cleans unstructured data from across the web. Creates structured databases automatically.",
      price: "$199/mo",
      rating: 4.6,
      sales: 512,
      image: agent1, // reusing for mockup
      tags: ["Data Science", "Scraping"],
      mcpCompatible: true,
      verified: false
    },
    {
      id: "5",
      name: "UI/UX Generator",
      creator: "DesignBot",
      description: "Generates high-fidelity Figma components from text descriptions and wireframes.",
      price: "$89/mo",
      rating: 4.5,
      sales: 4200,
      image: agent3, // reusing
      tags: ["Design", "Figma"],
      mcpCompatible: false,
      verified: true
    },
    {
      id: "6",
      name: "Security Auditor",
      creator: "CyberSec",
      description: "Continuously scans your repositories for vulnerabilities and submits PRs to fix them.",
      price: "$599/mo",
      rating: 5.0,
      sales: 340,
      image: agent2, // reusing
      tags: ["Development", "Security"],
      mcpCompatible: true,
      verified: true
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-4">Agent Marketplace</h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Discover thousands of autonomous agents built by top developers. Ready to deploy into your existing workflows.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10">
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1 max-w-md">
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <Input 
                placeholder="Search agents by name, tag, or creator..." 
                className="pl-10 bg-white/5 border-white/10 rounded-xl h-12 text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
              />
            </div>
            <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map(agent => (
            <AgentCard key={agent.id} {...agent} />
          ))}
        </div>
        
        {/* Load More */}
        <div className="mt-12 text-center">
          <Button variant="outline" className="h-12 px-8 border-white/10 bg-transparent hover:bg-white/5 text-white rounded-full">
            Load More Agents
          </Button>
        </div>

      </div>
    </div>
  );
}