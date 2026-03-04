import { ShieldCheck } from "lucide-react";

export default function Admin() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <ShieldCheck className="w-8 h-8 text-red-400" />
          <h1 className="text-3xl font-bold text-white" data-testid="text-admin-title">Admin Panel</h1>
        </div>
        <div className="glass-card rounded-2xl p-8 text-center">
          <p className="text-zinc-400 text-lg">Admin management features coming soon.</p>
        </div>
      </div>
    </div>
  );
}