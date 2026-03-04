// components/layout/Navbar.tsx
import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Search, Menu, User, Cpu, LogOut,
  ShieldCheck, Store, ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  useRole, isAdmin,
  VIEW_LABELS, ROLE_LABELS, ROLE_COLORS,
  USER_ROLES,
} from "@/lib/roles";

export function Navbar() {
  const [location]              = useLocation();
  const [signedIn, setSignedIn] = useState(false);
  const { toast }               = useToast();
  const { currentUser, activeView, toggleView } = useRole();

  // ── Nav items always visible ──────────────────────────────
  const navItems = [
    { href: "/marketplace", label: "Marketplace" },
    { href: "/bounties",    label: "Bounty Board" },
    { href: "/seller",      label: "Seller Dashboard", icon: <Store className="w-3.5 h-3.5" /> },
  ];

  // ── Toast copy ────────────────────────────────────────────
  function handleToggle() {
    toggleView();
    const next = activeView === "SELLER" ? "BUYER" : "SELLER";
    toast({
      title: next === "SELLER" ? "Creator Mode" : "Business Mode",
      description: next === "SELLER"
        ? "Viewing the marketplace as an Agent Builder."
        : "Viewing the marketplace as a Business / Buyer.",
    });
  }

  function handleSignIn() {
    setSignedIn(true);
    toast({ title: "Welcome back!", description: "You've successfully signed in to NEXUS." });
  }
  function handleSignOut() {
    setSignedIn(false);
    toast({ title: "Signed out", description: "See you next time!" });
  }

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Left: logo + nav pills ── */}
          <div className="flex items-center gap-8">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5 text-black" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">NEXUS</span>
            </Link>

            {/* Pill bar */}
            <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <div
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium
                                transition-colors cursor-pointer ${
                                  location === item.href
                                    ? "bg-white/10 text-white"
                                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                                }`}
                    data-testid={`nav-link-${item.href.replace("/", "")}`}
                  >
                    {item.icon ?? null}
                    {item.label}
                  </div>
                </Link>
              ))}

              {/* Admin pill — always visible when role === ADMIN, regardless of activeView */}
              {isAdmin(currentUser) && (
                <>
                  <span className="w-px h-5 bg-white/10 mx-1 rounded-full self-center" />
                  <Link href="/admin">
                    <div
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium
                                  transition-colors cursor-pointer ${
                                    location === "/admin"
                                      ? "bg-red-500/15 text-red-400 border border-red-500/20"
                                      : "text-zinc-500 hover:text-red-400 hover:bg-red-500/10"
                                  }`}
                      data-testid="nav-link-admin"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Admin
                    </div>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* ── Right: search + view toggle + role badge + auth ── */}
          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="hidden sm:flex relative group">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500
                                 group-focus-within:text-white transition-colors" />
              <input
                type="text"
                placeholder="Search agents..."
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm
                           focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20
                           w-48 lg:w-56 text-white placeholder:text-zinc-500 transition-all"
                data-testid="input-nav-search"
              />
            </div>

            {/* ── Creator / Business mode toggle ── */}
            <div
              onClick={handleToggle}
              data-testid="button-toggle-view"
              aria-label={`Switch to ${VIEW_LABELS[activeView === "SELLER" ? "BUYER" : "SELLER"]}`}
              className="hidden sm:flex items-center relative h-10 p-1 rounded-full cursor-pointer
                         bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl
                         hover:border-white/15 transition-all duration-300
                         shadow-[0_0_1px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              {/* Sliding glow indicator */}
              <div
                className={`absolute top-1 bottom-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                            ${activeView === "BUYER"
                              ? "left-1 w-[calc(50%-2px)] bg-teal-500/15 border border-teal-400/25 shadow-[0_0_12px_rgba(45,212,191,0.15),0_0_4px_rgba(45,212,191,0.1)]"
                              : "left-[calc(50%+1px)] w-[calc(50%-2px)] bg-blue-500/15 border border-blue-400/25 shadow-[0_0_12px_rgba(96,165,250,0.15),0_0_4px_rgba(96,165,250,0.1)]"
                            }`}
              />

              {/* Business side */}
              <span
                className={`relative z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium
                            transition-all duration-300 select-none
                            ${activeView === "BUYER"
                              ? "text-teal-300"
                              : "text-zinc-500 hover:text-zinc-400"
                            }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Business</span>
              </span>

              {/* Creator side */}
              <span
                className={`relative z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium
                            transition-all duration-300 select-none
                            ${activeView === "SELLER"
                              ? "text-blue-300"
                              : "text-zinc-500 hover:text-zinc-400"
                            }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Creator</span>
              </span>
            </div>

            {/* Role badge — shows permanent role (Admin stays red always) */}
            <span
              className={`hidden xl:inline-flex items-center text-xs font-medium
                          px-2.5 py-1 rounded-full border ${ROLE_COLORS[currentUser.role]}`}
              data-testid="badge-current-role"
            >
              {ROLE_LABELS[currentUser.role]}
            </span>

            {/* Profile → dashboard */}
            <Link href="/dashboard">
              <Button
                variant="ghost" size="icon"
                className="rounded-full text-zinc-400 hover:text-white hover:bg-white/10 hidden sm:flex"
                data-testid="button-profile"
              >
                <User className="w-5 h-5" />
              </Button>
            </Link>

            {/* Sign in / out */}
            {signedIn ? (
              <Button
                data-testid="button-sign-out"
                onClick={handleSignOut}
                className="hidden sm:flex bg-white/10 text-white hover:bg-white/20 rounded-full
                           font-medium px-5 border border-white/10 gap-2"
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