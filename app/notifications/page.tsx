
"use client";

import { useSessionStore } from "@/components/useSessionStore";

export default function Page() {
  const { user } = useSessionStore();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold">Notifications</h1>
        <p className="text-sm text-slate-400">
          Lightweight stub for this module – extend with your real features.
        </p>
      </div>
      <div className="card text-sm text-slate-300">
        <p>
          Active role:&nbsp;
          <span className="badge">
            {user ? user.role + " • " + user.team : "Not logged in"}
          </span>
        </p>
        <p className="mt-2 text-[11px] text-slate-400">
          Connect this screen to your backend (Supabase, Postgres, etc.) and add all the flows you described.
        </p>
      </div>
    </div>
  );
}
