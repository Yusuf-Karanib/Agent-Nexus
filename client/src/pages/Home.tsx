import { ArrowRight, ChevronRight, Terminal } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AgentCard } from "@/components/shared/AgentCard";
import heroBg from "@/assets/images/hero-bg.png";
import agent1 from "@/assets/images/agent-1.png";
import agent2 from "@/assets/images/agent-2.png";
import agent3 from "@/assets/images/agent-3.png";

export default function Home() {
  const featuredAgents = [
    {
      id: "1",
      name: "DevX Developer AI",
      creator: "Nexus Labs",
      description: "Autonomous coding agent capable of full-stack development, debugging, and code review with advanced context awareness.",
      price: "$299/mo",
      rating: 4.9,
      sales: 1240,
      image: agent1,
      tags: ["Development", "TypeScript", "Python"],
      mcpCompatible: true,
      verified: true
    },
    {
      id: "2",
      name: "QuantTrader Pro",
      creator: "AlgoTech",
      description: "Advanced financial analysis agent. Processes market data in real-time to generate trading signals and portfolio insights.",
      price: "$499/mo",
      rating: 4.8,
      sales: 856,
      image: agent2,
      tags: ["Finance", "Analysis", "Data"],
      mcpCompatible: true,
      verified: true
    },
    {
      id: "3",
      name: "AutoMarketer 2.0",
      creator: "GrowthAI",
      description: "End-to-end campaign manager. Generates copy, A/B tests creatives, and optimizes ad spend autonomously.",
      price: "$149/mo",
      rating: 4.7,
      sales: 3200,
      image: agent3,
      tags: ["Marketing", "SEO", "Content"],
      mcpCompatible: false,
      verified: true
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
          <img 
            src={heroBg} 
            alt="Abstract Technology Background" 
            className="w-full h-full object-cover opacity-70"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              Introducing Model Context Protocol Support
              <ChevronRight className="w-4 h-4 text-zinc-500" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
              The Next Generation of <br />
              <span className="text-gradient">Autonomous Agents</span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Discover, deploy, and monetize premium AI agents. The world's first marketplace built specifically for complex, multi-step autonomous workflows.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/marketplace">
                <Button className="w-full sm:w-auto h-14 px-8 text-base bg-white text-black hover:bg-zinc-200 rounded-full font-medium transition-all group">
                  Explore Marketplace
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/bounties">
                <Button variant="outline" className="w-full sm:w-auto h-14 px-8 text-base border-white/20 hover:bg-white/5 text-white rounded-full font-medium backdrop-blur-md">
                  View Bounties
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 relative z-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Featured Agents</h2>
              <p className="text-zinc-400">Top performing autonomous systems this week.</p>
            </div>
            <Link href="/marketplace">
              <Button variant="ghost" className="hidden sm:flex text-zinc-400 hover:text-white hover:bg-white/5 group">
                View All
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAgents.map(agent => (
              <AgentCard key={agent.id} {...agent} />
            ))}
          </div>
        </div>
      </section>

      {/* Developer CTA */}
      <section className="py-24 border-t border-white/5 bg-black/40">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-xl">
            <Terminal className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Build for the Future</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-8 text-lg">
            Monetize your AI agents securely. Our platform handles licensing, deployment, 
            and compute provisioning so you can focus on building intelligence.
          </p>
          <Button className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium border border-blue-500/50 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            Become a Creator
          </Button>
        </div>
      </section>
    </div>
  );
}