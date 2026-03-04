import { useState, useCallback } from "react";

export type UserRole = "BUYER" | "SELLER" | "ADMIN";
export type ActiveView = "BUYER" | "SELLER";

export interface AppUser {
  role: UserRole;
  name: string;
}

export const USER_ROLES: UserRole[] = ["BUYER", "SELLER", "ADMIN"];

export const ROLE_LABELS: Record<UserRole, string> = {
  BUYER: "Business",
  SELLER: "Creator",
  ADMIN: "Admin",
};

export const VIEW_LABELS: Record<ActiveView, string> = {
  BUYER: "Business Mode",
  SELLER: "Creator Mode",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  BUYER: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  SELLER: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  ADMIN: "bg-red-500/10 text-red-400 border-red-500/20",
};

export function isAdmin(user: AppUser): boolean {
  return user.role === "ADMIN";
}

export function useRole() {
  const [currentUser] = useState<AppUser>({ role: "SELLER", name: "Alex Dev" });
  const [activeView, setActiveView] = useState<ActiveView>("SELLER");

  const toggleView = useCallback(() => {
    setActiveView((prev) => (prev === "SELLER" ? "BUYER" : "SELLER"));
  }, []);

  return { currentUser, activeView, toggleView };
}