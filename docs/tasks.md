# Build plan: 7 small tasks

ChatGPT wrote the spec ([spec.md](spec.md)) but not the task list, so Claude Code split the spec into these tasks.
Each task is one commit on GitHub, and each one runs and can be tested on its own.

| # | Task (the prompt given to Claude Code) | How to check it worked |
|---|---|---|
| 1 | Read docs/spec.md. Set up the base layout: Arabic RTL, IBM Plex Sans Arabic font, the dark theme from section 3.1, and the header from section 3.2. No data yet. | `npm run dev`, open localhost:3000: dark page, right-to-left, title «امتحاناتي». |
| 2 | Add Supabase: install `@supabase/supabase-js` and `@supabase/ssr`, write `supabase/schema.sql` (table, check constraint, index, RLS policies from sections 5 and 6), add `.env.example`, and a browser client in `src/lib/supabase/client.ts`. | Run the SQL in Supabase → SQL Editor. Table Editor shows `exams` with RLS enabled. |
| 3 | On page load, sign in anonymously if there is no session, then load this user's exams. Show the loading, error (with retry) and empty states from sections 3.2 and 8. | Open the app: empty state. Supabase → Authentication → Users shows one anonymous user. |
| 4 | Add the «+ ضيف امتحان» form (section 2, feature 1) as a bottom sheet: validation, no double submit, keep the data on error, success message. | Add an exam: it appears in the list and in Table Editor. Refresh: still there. |
| 5 | Live countdown (feature 2) with one shared clock, sorting, and finished exams moving to «امتحانات خلصت» (feature 4). | Add an exam 2 minutes from now and watch it count down, then move to the finished section. |
| 6 | Delete with a confirmation dialog (feature 3). Built on branch `feature/delete-exam`, then merged. | Delete an exam: confirm dialog names the subject, the row disappears from Table Editor. |
| 7 | Summary line («عندك ٤ امتحانات جاية»), mobile checks (no horizontal scroll, 44px buttons), README. Lint + build must pass. | `npm run lint` and `npm run build` pass. Open on a phone. |
| 8 | Deploy: push to GitHub, import to Vercel, add the two env variables, connect GitHub so every push deploys. | The Vercel link works on a phone. A new push makes a new deployment. |

## After v1: a change request

| # | Task | How to check it worked |
|---|---|---|
| 9 | Mo asked to edit upcoming exams, not only add and delete. Spec section 10 had "Editing existing exams" out of scope; this request replaces that line. Add an «تعديل» button on upcoming cards that opens the same form filled in. Database: an UPDATE policy for the student's own exams that haven't started yet, and only `subject` and `exam_at` may change (`supabase/002-edit-exams.sql`). Built on branch `feature/edit-exam`. | Edit an upcoming exam: the card and the countdown change, and so does the row in Table Editor. Finished exams have no «تعديل». |

## Where the build differs from the spec (and why)

- **No `proxy.ts` and no server Supabase client.** The spec suggests them "where required". Every read and write happens in the browser and is protected by RLS, and the browser client refreshes the session by itself, so a proxy would add a call to Supabase on every page load for nothing. If a later version reads data on the server, add them then.
