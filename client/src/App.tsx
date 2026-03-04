import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import NotFound from "@/pages/not-found";
// Pages
import Home            from "@/pages/Home";
import Marketplace     from "@/pages/Marketplace";
import Bounties        from "@/pages/Bounties";
import Dashboard       from "@/pages/Dashboard";
import Admin           from "@/pages/Admin";           // ← new
import SellerDashboard from "@/pages/SellerDashboard"; // ← new

function Router() {
  return (
    <Switch>
      <Route path="/"          component={Home} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/bounties"  component={Bounties} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/admin"     component={Admin} />           {/* ← new */}
      <Route path="/seller"    component={SellerDashboard} /> {/* ← new */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
          <Navbar />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;