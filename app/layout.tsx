
import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";
import { SessionSwitcher } from "@/components/SessionSwitcher";

export const metadata: Metadata = {
  title: "Zeebo ATS",
  description: "Lightweight ATS for recruiters, benchsales and companies",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="flex h-screen">
          <aside className="hidden md:flex w-60 flex-col border-r border-slate-800 bg-slate-950/80">
            <div className="px-4 py-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-2xl bg-indigo-500 flex items-center justify-center text-xs font-bold">
                  Z
                </div>
                <div>
                  <div className="text-sm font-semibold">Zeebo ATS</div>
                  <div className="text-[11px] text-slate-400">
                    Super-light talent OS
                  </div>
                </div>
              </div>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
              <NavLink href="/">Dashboard</NavLink>
              <NavLink href="/jobs">Jobs</NavLink>
              <NavLink href="/talent">Talent DB</NavLink>
              <NavLink href="/network">My Network</NavLink>
              <NavLink href="/messaging">Messaging</NavLink>
              <NavLink href="/notifications">Notifications</NavLink>
              <NavLink href="/settings">Settings</NavLink>
            </nav>
            <div className="border-t border-slate-800 p-3">
              <SessionSwitcher />
            </div>
          </aside>
          <main className="flex-1 flex flex-col">
            <header className="md:hidden border-b border-slate-800 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-2xl bg-indigo-500 flex items-center justify-center text-xs font-bold">
                  Z
                </div>
                <div>
                  <div className="text-sm font-semibold">Zeebo ATS</div>
                  <div className="text-[11px] text-slate-400">
                    Super-light talent OS
                  </div>
                </div>
              </div>
              <SessionSwitcher />
            </header>
            <div className="flex-1 overflow-y-auto bg-slate-950 px-3 md:px-6 py-4">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}

function NavLink(props: { href: string; children: ReactNode }) {
  const { href, children } = props;
  return (
    <Link
      href={href}
      className="flex items-center rounded-xl px-3 py-2 text-slate-300 hover:bg-slate-900 hover:text-white text-sm"
    >
      {children}
    </Link>
  );
}
