import { Store, Package2, DollarSign, BarChart3 } from "lucide-react";

export default function SellerDashboard() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center gap-3 mb-8">
          <Store className="w-8 h-8 text-blue-400" />
          <h1 className="text-3xl font-bold text-white" data-testid="text-seller-title">Creator Dashboard</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Package2, label: "Published Agents", value: "4", change: "+1 this month" },
            { icon: DollarSign, label: "Total Revenue", value: "$2,340", change: "+18% this month" },
            { icon: BarChart3, label: "Total Downloads", value: "1.8K", change: "+240 this week" },
          ].map((stat, i) => (
            <div key={i} className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-zinc-400 text-sm mb-2">
                <stat.icon className="w-4 h-4" />
                {stat.label}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-xs text-emerald-400">{stat.change}</div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-8 text-center">
          <p className="text-zinc-400 text-lg">Agent management and analytics coming soon.</p>
        </div>
      </div>
    </div>
  );
}