import { Activity, CreditCard, Settings, Package2, Shield } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="glass-card rounded-2xl p-4 sticky top-28">
              <div className="flex items-center gap-3 mb-8 px-2 mt-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-zinc-900 border border-black flex items-center justify-center overflow-hidden">
                     {/* Avatar placeholder */}
                     <span className="text-lg font-bold text-white">AL</span>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-white">Alex Dev</div>
                  <div className="text-xs text-zinc-500">Pro Plan</div>
                </div>
              </div>

              <nav className="space-y-1">
                {[
                  { icon: Activity, label: "Overview", active: true },
                  { icon: Package2, label: "My Agents" },
                  { icon: CreditCard, label: "Billing" },
                  { icon: Shield, label: "API Keys" },
                  { icon: Settings, label: "Settings" },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      item.active 
                        ? "bg-white/10 text-white" 
                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-8">Overview</h1>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Active Deployments", value: "12", change: "+2 this week" },
                { label: "Monthly Spend", value: "$420.50", change: "-$40 vs last month" },
                { label: "API Calls", value: "1.2M", change: "+15% this week" },
              ].map((stat, i) => (
                <div key={i} className="glass-card rounded-2xl p-5">
                  <div className="text-zinc-400 text-sm mb-2">{stat.label}</div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-xs text-emerald-400">{stat.change}</div>
                </div>
              ))}
            </div>

            {/* Active Agents */}
            <h2 className="text-xl font-bold text-white mb-4">Deployed Agents</h2>
            <div className="glass-card rounded-2xl p-1">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase">Agent</th>
                    <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase">Usage</th>
                    <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase text-right">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { name: "DevX Developer AI", status: "Active", usage: "450 calls", cost: "$120.00" },
                    { name: "UI/UX Generator", status: "Active", usage: "120 calls", cost: "$45.50" },
                    { name: "Security Auditor", status: "Paused", usage: "0 calls", cost: "$0.00" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-4 text-sm font-medium text-white">{row.name}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          row.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-500/10 text-zinc-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-zinc-400">{row.usage}</td>
                      <td className="px-4 py-4 text-sm text-white text-right">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}