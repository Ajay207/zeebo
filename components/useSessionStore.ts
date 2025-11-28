
"use client";

import { create } from "zustand";

export type UserRole =
  | "EXECUTIVE"
  | "ADMIN_MANAGER"
  | "HR_MANAGER"
  | "BDM"
  | "RECRUITING_MANAGER"
  | "RECRUITER_TL"
  | "RECRUITER"
  | "SALES_MANAGER"
  | "SALES_TL"
  | "BENCHSALES"
  | "JOB_SEEKER";

export type TeamType = "RECRUITING" | "SALES" | "HR" | "ADMIN" | "EXECUTIVE";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: UserRole;
  team: TeamType;
}

type SessionState = {
  user: SessionUser | null;
  loginAs: (user: SessionUser) => void;
  logout: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  loginAs: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
