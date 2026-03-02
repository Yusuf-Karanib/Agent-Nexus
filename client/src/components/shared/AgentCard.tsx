import { ArrowUpRight, CheckCircle2, Shield, Star, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AgentCardProps {
  id: string;
  name: string;
  creator: string;
  description: string;
  price: string;
  rating: number;
  sales: number;
  image: string;
  tags: string[];
  mcpCompatible?: boolean;
  verified?: boolean;
}

export function AgentCard({
  name,
  creator,
  description,
  price,
  rating,
  sales,
  image,
  tags,
  mcpCompatible,
  verified
}: AgentCardProps) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full cursor-pointer relative">
      {/* MCP Badge Placeholder */}
      {mcpCompatible && (
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5 backdrop-blur-md">
            <Zap className="w-3 h-3" />
            MCP Ready
          </div>
        </div>
      )}

      <div className="h-48 overflow-hidden relative bg-zinc-900/50 flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-0" />
        <img 
          src={image} 
          alt={name} 
          className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-500 z-10 drop-shadow-2xl" 
        />
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors line-clamp-1">{name}</h3>
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
              <span>by {creator}</span>
              {verified && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />}
            </div>
          </div>
          <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium text-white">{rating}</span>
          </div>
        </div>
        
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2 leading-relaxed flex-1">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-white/10 text-zinc-300 border-white/5 font-normal">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
          <div>
            <span className="text-zinc-500 text-xs block mb-0.5">{sales.toLocaleString()} deployments</span>
            <span className="text-white font-semibold">{price}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}