import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BountyCard } from "@/components/shared/BountyCard";
import { useQuery } from "@tanstack/react-query";
import type { Bounty } from "@shared/schema";

export default function Bounties() {
  const { data: bounties = [], isLoading } = useQuery<Bounty[]>({
    queryKey: ["/api/bounties"],
  });

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white mb-4" data-testid="text-bounties-title">Bounty Board</h1>
            <p className="text-zinc-400 text-lg">
              Companies are looking for custom AI agents. Build them and earn rewards.
            </p>
          </div>
          <Button data-testid="button-post-bounty" className="bg-white text-black hover:bg-zinc-200 rounded-full h-12 px-6 font-medium shrink-0">
            <Plus className="w-4 h-4 mr-2" />
            Post a Bounty
          </Button>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-card rounded-2xl h-48 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {bounties.map((bounty) => (
              <BountyCard key={bounty.id} {...bounty} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}