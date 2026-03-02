import { Clock, DollarSign, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Bounty } from "@shared/schema";

export function BountyCard({
  title,
  company,
  reward,
  deadline,
  description,
  applicants,
  skills
}: Bounty) {
  return (
    <div className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300" data-testid={`card-bounty-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="text-zinc-400 text-sm mb-1">{company}</div>
          <h3 className="text-xl font-semibold text-white" data-testid={`text-bounty-title-${title}`}>{title}</h3>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-green-400 font-bold text-lg" data-testid={`text-bounty-reward-${title}`}>
            <DollarSign className="w-4 h-4" />
            {reward}
          </div>
        </div>
      </div>

      <p className="text-zinc-400 text-sm mb-6 line-clamp-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {skills.map(skill => (
          <Badge key={skill} variant="outline" className="border-white/10 text-zinc-300 bg-black/20">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
            <Clock className="w-4 h-4" />
            {deadline}
          </div>
          <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
            <Users className="w-4 h-4" />
            {applicants} Applicants
          </div>
        </div>
        <Button data-testid={`button-apply-${title}`} className="bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full h-8 px-4 text-xs font-medium">
          Apply Now
        </Button>
      </div>
    </div>
  );
}