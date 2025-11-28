
"use client";

import { useSessionStore } from "@/components/useSessionStore";

type JobStatus = "OPEN" | "ON_HOLD" | "CLOSED";

type Job = {
  id: string;
  title: string;
  client: string;
  location: string;
  status: JobStatus;
  owner: string;
  team: "RECRUITING" | "SALES";
};

const mockJobs: Job[] = [
  {
    id: "JOB-001",
    title: "Senior Java Developer",
    client: "Delta Financial",
    location: "Dallas, TX (Hybrid)",
    status: "OPEN",
    owner: "Ravi (BDM)",
    team: "RECRUITING",
  },
  {
    id: "JOB-002",
    title: "DevOps Engineer (AWS)",
    client: "Skyline Health",
    location: "Remote",
    status: "OPEN",
    owner: "Ravi (BDM)",
    team: "RECRUITING",
  },
  {
    id: "JOB-003",
    title: "Sr. Benchsales Recruiter",
    client: "Internal",
    location: "Hyderabad, India",
    status: "ON_HOLD",
    owner: "Priya (HR)",
    team: "SALES",
  },
];

export default function JobsPage() {
  const { user } = useSessionStore();

  const canCreateJob =
    user?.role === "BDM" ||
    user?.role === "RECRUITING_MANAGER" ||
    user?.role === "EXECUTIVE";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold">Jobs</h1>
          <p className="text-sm text-slate-400">
            Central hub for all client requirements and internal roles.
          </p>
        </div>
        {canCreateJob && (
          <button className="btn-primary text-xs">
            + Create Job (BDM / Manager)
          </button>
        )}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-medium">Open Requirements</div>
            <div className="text-[11px] text-slate-400">
              Created by BDM / Recruiting Managers and assigned to recruiters.
            </div>
          </div>
          <div className="flex gap-2 text-[11px]">
            <span className="badge">Filter: All</span>
            <span className="badge">Team: Recruiting</span>
          </div>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-2">
            <thead className="text-[11px] text-slate-400">
              <tr>
                <th className="text-left font-normal px-2">Job ID</th>
                <th className="text-left font-normal px-2">Title</th>
                <th className="text-left font-normal px-2">Client</th>
                <th className="text-left font-normal px-2">Location</th>
                <th className="text-left font-normal px-2">Status</th>
                <th className="text-left font-normal px-2">Owner</th>
              </tr>
            </thead>
            <tbody>
              {mockJobs.map((job) => (
                <tr key={job.id}>
                  <td className="px-2 py-2 align-top">
                    <div className="badge">{job.id}</div>
                  </td>
                  <td className="px-2 py-2 align-top">
                    <div className="font-medium">{job.title}</div>
                    <div className="text-[11px] text-slate-500">
                      Submissions • Interviews • Closures
                    </div>
                  </td>
                  <td className="px-2 py-2 align-top">{job.client}</td>
                  <td className="px-2 py-2 align-top">{job.location}</td>
                  <td className="px-2 py-2 align-top">
                    <StatusPill status={job.status} />
                  </td>
                  <td className="px-2 py-2 align-top text-slate-400">
                    {job.owner}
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

function StatusPill({ status }: { status: JobStatus }) {
  const label =
    status === "OPEN" ? "Open" : status === "ON_HOLD" ? "On Hold" : "Closed";
  return <span className="badge">{label}</span>;
}
