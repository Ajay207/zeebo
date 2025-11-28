
"use client";

import { useSessionStore } from "@/components/useSessionStore";

type TalentStatus = "BENCH" | "ACTIVE_PIPELINE" | "PLACED";

type Talent = {
  id: string;
  name: string;
  primarySkill: string;
  location: string;
  visa: string;
  status: TalentStatus;
  owner: string;
};

const mockTalent: Talent[] = [
  {
    id: "CAND-001",
    name: "John Doe",
    primarySkill: "Java / Spring Boot",
    location: "New Jersey, USA",
    visa: "H1B",
    status: "BENCH",
    owner: "Imran (Benchsales)",
  },
  {
    id: "CAND-002",
    name: "Anjali Rao",
    primarySkill: "Data Engineer (AWS)",
    location: "Texas, USA",
    visa: "GC",
    status: "ACTIVE_PIPELINE",
    owner: "Sara (Recruiter)",
  },
];

export default function TalentPage() {
  const { user } = useSessionStore();

  const canAddTalent =
    user?.role === "BENCHSALES" ||
    user?.role === "RECRUITER" ||
    user?.role === "RECRUITING_MANAGER" ||
    user?.role === "SALES_MANAGER" ||
    user?.role === "EXECUTIVE";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold">Talent DB</h1>
          <p className="text-sm text-slate-400">
            Unified bench + pipeline database for job-seekers.
          </p>
        </div>
        {canAddTalent && (
          <button className="btn-primary text-xs">
            + Add Candidate / Bench Profile
          </button>
        )}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3 text-xs">
          <div>
            <div className="font-medium">Bench & Pipeline</div>
            <div className="text-[11px] text-slate-400">
              Sales team markets bench; recruiting team submits to clients.
            </div>
          </div>
          <div className="flex gap-2">
            <span className="badge">Filter: All</span>
            <span className="badge">Status: Bench</span>
          </div>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-2">
            <thead className="text-[11px] text-slate-400">
              <tr>
                <th className="text-left font-normal px-2">ID</th>
                <th className="text-left font-normal px-2">Candidate</th>
                <th className="text-left font-normal px-2">Primary Skill</th>
                <th className="text-left font-normal px-2">Location</th>
                <th className="text-left font-normal px-2">Work Auth</th>
                <th className="text-left font-normal px-2">Status</th>
                <th className="text-left font-normal px-2">Owner</th>
              </tr>
            </thead>
            <tbody>
              {mockTalent.map((t) => (
                <tr key={t.id}>
                  <td className="px-2 py-2 align-top">
                    <span className="badge">{t.id}</span>
                  </td>
                  <td className="px-2 py-2 align-top">
                    <div className="font-medium">{t.name}</div>
                  </td>
                  <td className="px-2 py-2 align-top">{t.primarySkill}</td>
                  <td className="px-2 py-2 align-top">{t.location}</td>
                  <td className="px-2 py-2 align-top">{t.visa}</td>
                  <td className="px-2 py-2 align-top">
                    <span className="badge">{t.status}</span>
                  </td>
                  <td className="px-2 py-2 align-top text-slate-400">
                    {t.owner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
