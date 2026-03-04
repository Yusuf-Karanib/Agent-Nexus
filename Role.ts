// lib/roles.ts
// ─────────────────────────────────────────────────────────────
// Role = permissions (never changes at runtime for a given session).
// activeView = UI mode ("BUYER" | "SELLER"). Any role can toggle it.
// ADMIN keeps full permissions regardless of which view is active.
// ─────────────────────────────────────────────────────────────
import { createContext, useContext, useState, type ReactNode } from "react";

// ── Role constants ────────────────────────────────────────────
export const USER_ROLES = {
  BUYER:  "BUYER",
  SELLER: "SELLER",
  ADMIN:  "ADMIN",
} as const;

export type UserRole    = (typeof USER_ROLES)[keyof typeof USER_ROLES];
export type ActiveView  = "BUYER" | "SELLER"; // the two UI modes

// ── User shape ────────────────────────────────────────────────
export interface AppUser {
  id:          string;
  displayName: string;
  email:       string;
  role:        UserRole;  // ← permanent permission level, never toggled
  avatarUrl?:  string;
  joinedAt:    string;
}

// ── Type guards (based on role, not activeView) ───────────────
export function isAdmin(user: AppUser | null): boolean {
  return user?.role === USER_ROLES.ADMIN;
}
export function isSeller(user: AppUser | null): boolean {
  return user?.role === USER_ROLES.SELLER || user?.role === USER_ROLES.ADMIN;
}
export function isBuyer(user: AppUser | null): boolean {
  return user?.role === USER_ROLES.BUYER || user?.role === USER_ROLES.ADMIN;
}

// ── Mock users ────────────────────────────────────────────────
export const MOCK_ADMIN_USER: AppUser = {
  id: "admin-001", displayName: "Marketplace Admin",
  email: "admin@agentmarket.ae", role: USER_ROLES.ADMIN, joinedAt: "2025-01-01",
};
export const MOCK_SELLER_USER: AppUser = {
  id: "seller-001", displayName: "DXB-AI Labs",
  email: "hello@dxbailabs.ae", role: USER_ROLES.SELLER, joinedAt: "2025-06-15",
};
export const MOCK_BUYER_USER: AppUser = {
  id: "buyer-001", displayName: "Rimal Properties",
  email: "tech@rimalprops.ae", role: USER_ROLES.BUYER, joinedAt: "2025-09-20",
};

// ── Default activeView per role ───────────────────────────────
function defaultView(user: AppUser): ActiveView {
  return user.role === USER_ROLES.SELLER ? "SELLER" : "BUYER";
  // ADMIN defaults to BUYER view but can freely switch
}

// ── Context shape ─────────────────────────────────────────────
interface RoleContextValue {
  /** Logged-in user — role/permissions never change during a session */
  currentUser: AppUser;
  /** Current UI mode — independent of role for ADMIN */
  activeView: ActiveView;
  /** Toggle activeView between BUYER and SELLER (works for ALL roles) */
  toggleView: () => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

// ── RoleProvider ──────────────────────────────────────────────
// Wrap your app in App.tsx:
//
//   import { RoleProvider, MOCK_ADMIN_USER } from "@/lib/roles";
//   <RoleProvider initialUser={MOCK_ADMIN_USER}>
//     {children}
//   </RoleProvider>
//
export function RoleProvider({
  children,
  initialUser = MOCK_ADMIN_USER,
}: {
  children:     ReactNode;
  initialUser?: AppUser;
}) {
  const [currentUser] = useState<AppUser>(initialUser);
  const [activeView, setActiveView] = useState<ActiveView>(defaultView(initialUser));

  const toggleView = () =>
    setActiveView((v) => (v === "SELLER" ? "BUYER" : "SELLER"));

  return (
    <RoleContext.Provider value={{ currentUser, activeView, toggleView }}>
      {children}
    </RoleContext.Provider>
  );
}

// ── useRole hook ──────────────────────────────────────────────
// const { currentUser, activeView, toggleView } = useRole();
//
// Pattern for conditional rendering in pages:
//   if (activeView === "SELLER") { /* show seller UI */ }
//   if (isAdmin(currentUser))    { /* always show admin tools */ }
//
export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole() must be called inside <RoleProvider>.");
  return ctx;
}

// ── Display helpers ───────────────────────────────────────────
export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN:  "Admin",
  SELLER: "Agent Builder",
  BUYER:  "Business / Buyer",
};

export const VIEW_LABELS: Record<ActiveView, string> = {
  SELLER: "Creator Mode",
  BUYER:  "Business Mode",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  ADMIN:  "bg-red-500/10     text-red-400     border-red-500/20",
  SELLER: "bg-blue-500/10    text-blue-400    border-blue-500/20",
  BUYER:  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export const VIEW_COLORS: Record<ActiveView, string> = {
  SELLER: "bg-blue-500/10  text-blue-300  border-blue-500/25",
  BUYER:  "bg-teal-500/10  text-teal-300  border-teal-500/25",
};