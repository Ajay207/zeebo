
# Zeebo ATS (MVP)

This is a **super lightweight MVP** of the Zeebo ATS you described – designed to deploy easily on **Vercel**.

## Tech stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Zustand (for in-browser session/role switching only – no backend yet)

> This is a front-end-first prototype. You can keep it purely static, or later hook up:
> - a hosted Postgres (Neon, Supabase, RDS, PlanetScale/MySQL), or
> - a serverless KV / Firestore / Supabase
> and wire real APIs.

## Features wired in this MVP

- **Role presets**: quick switch between Executive, Recruiting Manager, Recruiter, Benchsales, HR Manager.
- **Dashboard**:
  - High-level KPIs (Applications, Submissions, Interviews, Closures).
  - Pipeline snapshot from Application → Submission → Interview → Closure.
  - Role-aware shortcuts (different quick links per team: Recruiting, Sales, HR, Admin, Executive).
- **Jobs module**:
  - Table of jobs with `Job ID`, `Title`, `Client`, `Location`, `Status`, `Owner`.
  - `Create Job` button visible only for BDM/Recruiting Manager/Executive (permission logic stubbed on UI).
- **Talent DB**:
  - Bench + pipeline talent list with key fields and owners.
  - `Add Candidate / Bench Profile` action enabled for Recruiting/Sales leaders and recruiters.
- **Stubs for**:
  - My Network
  - Messaging
  - Notifications
  - Settings

All modules read the active role from a small **Zustand session store** so you can quickly simulate:
- Executive Team
- Recruiting Team (BDM, Manager, Recruiter TL, Recruiter)
- Sales Team (Manager, TL, Benchsales)
- HR Team
- Admin

## How to run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## How to deploy to Vercel

1. Create a new Git repo and push this code to GitHub/GitLab/Bitbucket.
2. In Vercel:
   - Click **New Project**
   - Import the repo
   - Use the default Next.js settings
3. After deploy, Zeebo ATS MVP will be online.

You can then gradually:
- Replace the mock arrays (`mockJobs`, `mockTalent`) with calls to your DB/API.
- Add **API routes** in `app/api` for:
  - Jobs CRUD
  - Talent CRUD
  - Submissions, RTR uploads, status changes
- Implement the detailed permission matrix you defined (Manager/TL/Benchsales/Recruiter/HR/Admin/Executive).

This repo is intentionally small and focused so you can move fast on Vercel.
