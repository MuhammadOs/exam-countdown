# امتحاناتي · Exam Countdown

A small web app for Egyptian students: add your exams, see a live countdown for each one, nearest first, and edit or delete them. Arabic, mobile-first, no sign-up.

Built as the live demo for the **Vibe Lab** workshop intro, in five steps:

| Step | Tool | In this repo |
|---|---|---|
| 1. Prompt | ChatGPT turned the idea into a spec | [docs/spec.md](docs/spec.md) |
| 2. Dev environment | VS Code + Claude Code, task by task | [docs/tasks.md](docs/tasks.md), one commit per task |
| 3. Version control | Git + GitHub, a feature branch merged | `feature/delete-exam` |
| 4. Database | Supabase: table + Row Level Security | [supabase/schema.sql](supabase/schema.sql) |
| 5. Deployment | Vercel, connected to GitHub | every push to `main` deploys |

Where the AI got it wrong, and how it was caught: [docs/build-log.md](docs/build-log.md).

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Supabase (anonymous sign-in + RLS) · Vercel

## Run it locally

1. Create a Supabase project and turn on **Authentication → Sign In / Providers → Allow anonymous sign-ins**.
2. In **SQL Editor**, run [supabase/schema.sql](supabase/schema.sql). (An existing v1 database only needs [supabase/002-edit-exams.sql](supabase/002-edit-exams.sql).)
3. Copy `.env.example` to `.env.local` and fill in the URL and publishable key from **Connect**.
4. Run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Import the repo in Vercel, add the same two variables from `.env.example`, deploy. After that, every push to `main` deploys by itself.

## How the data is protected

Each visitor gets an anonymous Supabase user. The `exams` table has RLS on, so a student can only read, add, edit (while still upcoming) and delete their own rows, and visitors who are not signed in get nothing. The publishable key in the browser is safe for that reason. Exams stay on the same browser: clearing the browser data starts a new, empty list.
