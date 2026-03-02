import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, User, Cpu, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function Navbar() {
  const [location] = useLocation();
  const [signedIn, setSignedIn] = useState(false);
  const { toast } = useToast();

  const navItems = [
    { href: "/marketplace", label: "Marketplace" },
    { href: "/bounties", label: "Bounty Board" },
  ];

  function handleSignIn() {
    setSignedIn(true);
    toast({
      title: "Welcome back!",
      description: "You've successfully signed in to NEXUS.",
    });
  }

  function handleSignOut() {
    setSignedIn(false);
    toast({
      title: "Signed out",
      description: "See you next time!",
    });
  }

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5 text-black" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">NEXUS</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <div className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    location === item.href 
                      ? "bg-white/10 text-white" 
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}>
                    {item.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex relative group">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-white transition-colors" />
              <input 
                type="text" 
                placeholder="Search agents..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 w-64 text-white placeholder:text-zinc-500 transition-all"
                data-testid="input-nav-search"
              />
            </div>
            
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="rounded-full text-zinc-400 hover:text-white hover:bg-white/10 hidden sm:flex" data-testid="button-profile">
                <User className="w-5 h-5" />
              </Button>
            </Link>

            {signedIn ? (
              <Button
                data-testid="button-sign-out"
                onClick={handleSignOut}
                className="hidden sm:flex bg-white/10 text-white hover:bg-white/20 rounded-full font-medium px-6 border border-white/10 gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            ) : (
              <Button
                data-testid="button-sign-in"
                onClick={handleSignIn}
                className="hidden sm:flex bg-white text-black hover:bg-zinc-200 rounded-full font-medium px-6"
              >
                Sign In
              </Button>
            )}

            <Button variant="ghost" size="icon" className="md:hidden text-zinc-400">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}