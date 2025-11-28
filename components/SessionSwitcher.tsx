
"use client";

import { useSessionStore, SessionUser } from "./useSessionStore";

const presets: SessionUser[] = [
  {
    id: "1",
    name: "Elena (Exec)",
    email: "elena@acme.io",
    company: "Acme Corp",
    role: "EXECUTIVE",
    team: "EXECUTIVE",
  },
  {
    id: "2",
    name: "Ravi (Recruiting Mgr)",
    email: "ravi@acme.io",
    company: "Acme Corp",
    role: "RECRUITING_MANAGER",
    team: "RECRUITING",
  },
  {
    id: "3",
    name: "Sara (Recruiter)",
    email: "sara@acme.io",
    company: "Acme Corp",
    role: "RECRUITER",
    team: "RECRUITING",
  },
  {
    id: "4",
    name: "Imran (Sales/Benchsales)",
    email: "imran@acme.io",
    company: "Acme Corp",
    role: "BENCHSALES",
    team: "SALES",
  },
  {
    id: "5",
    name: "Priya (HR)",
    email: "priya@acme.io",
    company: "Acme Corp",
    role: "HR_MANAGER",
    team: "HR",
  },
];

export function SessionSwitcher() {
  const { user, loginAs, logout } = useSessionStore();

  return (
    <div className="space-y-2">
      <div className="text-[11px] uppercase tracking-wide text-slate-500">
        Active session
      </div>
      {user ? (
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-medium">{user.name}</div>
            <div className="text-[11px] text-slate-400">
              {user.role} • {user.team}
            </div>
          </div>
          <button
            onClick={logout}
            className="text-[11px] text-slate-400 hover:text-slate-200 underline"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="text-[11px] text-slate-500">
          Not logged in – pick a role:
        </div>
      )}

      <div className="flex flex-wrap gap-1">
        {presets.map((p) => (
          <button
            key={p.id}
            onClick={() => loginAs(p)}
            className="badge hover:border-indigo-500 hover:text-indigo-300"
          >
            {p.name.split(" ")[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
