import { ArrowRight, ChevronRight, Terminal } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AgentCard } from "@/components/shared/AgentCard";
import { useQuery } from "@tanstack/react-query";
import type { Agent } from "@shared/schema";

export default function Home() {
  const { data: agents = [], isLoading } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  const featured = agents.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/30 via-background/80 to-background z-10" />
          <div className="absolute inset-0 hero-grid opacity-20 z-0" />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm mb-8 backdrop-blur-md" data-testid="badge-mcp">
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
                <Button data-testid="button-explore" className="w-full sm:w-auto h-14 px-8 text-base bg-white text-black hover:bg-zinc-200 rounded-full font-medium transition-all group">
                  Explore Marketplace
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/bounties">
                <Button data-testid="button-bounties" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base border-white/20 hover:bg-white/5 text-white rounded-full font-medium backdrop-blur-md">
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

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="glass-card rounded-2xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(agent => (
                <AgentCard key={agent.id} {...agent} />
              ))}
            </div>
          )}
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
          <Button data-testid="button-creator" className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium border border-blue-500/50 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            Become a Creator
          </Button>
        </div>
      </section>
    </div>
  );
}