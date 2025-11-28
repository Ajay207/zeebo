
"use client";

import { useSessionStore } from "@/components/useSessionStore";

const kpiCards = [
  { label: "Applications", value: 128 },
  { label: "Submissions", value: 64 },
  { label: "Interviews", value: 18 },
  { label: "Closures", value: 6 },
];

export default function DashboardPage() {
  const { user } = useSessionStore();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold">
            {user ? `Welcome back, ${user.name.split(" ")[0]}` : "Welcome to Zeebo"}
          </h1>
          <p className="text-sm text-slate-400">
            Unified cockpit for recruiters, benchsales, HR, admin & executives.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((k) => (
          <div key={k.label} className="card">
            <div className="text-xs text-slate-400">{k.label}</div>
            <div className="mt-1 text-2xl font-semibold">{k.value}</div>
            <div className="mt-1 text-[11px] text-emerald-400">
              +8% vs last 7 days
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium">Pipeline snapshot</h2>
              <p className="text-[11px] text-slate-400">
                From Application → Submission → Interview → Closure
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[11px]">
            <Stage label="Applied" value={128} />
            <Stage label="Submitted" value={64} />
            <Stage label="Interview" value={18} />
            <Stage label="Closure" value={6} />
          </div>
        </div>

        <div className="card">
          <h2 className="text-sm font-medium">Role-aware shortcuts</h2>
          <p className="mt-1 text-[11px] text-slate-400">
            We surface quick links based on your active role.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {user ? (
              <>
                {user.team === "RECRUITING" && (
                  <>
                    <QuickLink label="Create Job" href="/jobs?create=1" />
                    <QuickLink label="Assign Jobs to Team" href="/jobs?view=team" />
                    <QuickLink label="Review Submissions" href="/jobs?view=submissions" />
                  </>
                )}
                {user.team === "SALES" && (
                  <>
                    <QuickLink label="Bench Candidates" href="/talent?view=bench" />
                    <QuickLink label="Submissions to Approve" href="/jobs?view=sales-submissions" />
                  </>
                )}
                {user.team === "HR" && (
                  <>
                    <QuickLink label="Onboard Employee" href="/settings?tab=hr-onboarding" />
                    <QuickLink label="Create Team" href="/settings?tab=teams" />
                  </>
                )}
                {user.team === "ADMIN" && (
                  <>
                    <QuickLink label="Permissions Matrix" href="/settings?tab=permissions" />
                  </>
                )}
                {user.team === "EXECUTIVE" && (
                  <>
                    <QuickLink label="Org Analytics" href="/settings?tab=analytics" />
                    <QuickLink label="Create HR/Admin Team" href="/settings?tab=org" />
                  </>
                )}
              </>
            ) : (
              <span className="text-[11px] text-slate-500">
                Select a role from the left bottom to see shortcuts.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stage({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-2 py-3">
      <div className="text-[11px] text-slate-400">{label}</div>
      <div className="mt-1 text-xl font-semibold">{value}</div>
    </div>
  );
}

function QuickLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="badge border-slate-700 hover:border-indigo-500 hover:text-indigo-300"
    >
      {label}
    </a>
  );
}
