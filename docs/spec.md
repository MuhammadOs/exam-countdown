# Exam Countdown — Product & Technical Specification

> Written by ChatGPT from Mo's prompt (step 1 of the demo). Claude Code builds from this file.

**Version:** 1.0  
**Status:** MVP — Ready for implementation  
**Target:** Egyptian high school and university students  
**Language:** Egyptian Arabic (RTL)  
**Platform:** Responsive web application, mobile-first

---

# 1. Product Overview

## 1.1 Problem

Students often have multiple exams scheduled across different subjects and dates. They need a quick way to know:

- What is my next exam?
- How much time do I have left?
- Which exams have already finished?

Existing calendar applications are often too complicated for this specific need.

## 1.2 Product Goal

Build a lightweight exam countdown application that allows students to add their exams and monitor the remaining time until each one.

The application should:

- Be immediately understandable.
- Work particularly well on mobile phones.
- Require no traditional registration.
- Preserve exam data between visits.
- Present upcoming exams in chronological order.
- Automatically identify finished exams.

## 1.3 Target Users

Egyptian students:

- Thanaweya Amma students.
- University students.
- Students with multiple exams throughout the semester.

## 1.4 Core User Journey

1. Student opens the website.
2. The application silently establishes an anonymous Supabase session.
3. Student sees their exam list or an empty state.
4. Student adds an exam by entering its subject, date, and time.
5. The exam immediately appears in the list.
6. Countdown updates every second.
7. Once the exam time passes, the exam moves to the completed section.
8. Student closes the browser and returns later.
9. Previously saved exams are still available on the same browser/device.

---

# 2. MVP Features and Acceptance Criteria

## Feature 1: Add an Exam

The student can add an exam using a simple form.

**Required fields:**

| Field | Type | Required |
|---|---|---|
| Subject name | Text | Yes |
| Exam date | Date | Yes |
| Exam time | Time | Yes |

**Acceptance criteria:**

- A clearly visible button allows adding an exam.
- Clicking it opens a form or modal.
- Subject, date, and time are required.
- Subject is trimmed of leading/trailing whitespace.
- Empty or whitespace-only subjects are rejected.
- Subject length is limited to 80 characters.
- Date and time must be valid.
- The student can cancel without saving.
- Saving inserts the exam into Supabase.
- A successful save updates the visible list without requiring a page refresh.
- The form is cleared after successful submission.
- While saving, duplicate submissions are prevented.
- Errors are displayed in understandable Egyptian Arabic.
- A past exam can be added; it will immediately appear as completed.

**UI text:**

- Button: `+ ضيف امتحان`
- Subject: `اسم المادة`
- Subject placeholder: `مثلاً: رياضة`
- Date: `تاريخ الامتحان`
- Time: `ميعاد الامتحان`
- Submit: `حفظ الامتحان`
- Cancel: `إلغاء`
- Success: `الامتحان اتضاف بنجاح`
- Error: `حصلت مشكلة، حاول تاني`

## Feature 2: Exam List and Live Countdown

All exams appear in one vertically arranged list.

**Acceptance criteria:**

- Upcoming exams are sorted by exam date/time ascending.
- The nearest upcoming exam appears first.
- Every upcoming exam displays:
  - Subject name.
  - Exam date.
  - Exam time.
  - Remaining days.
  - Remaining hours.
  - Remaining minutes.
  - Remaining seconds.
- Countdown updates every second.
- Countdown never displays negative values.
- The countdown is calculated from the actual exam timestamp, not by decrementing a stored counter.
- The countdown remains correct after refreshing or reopening the application.
- If multiple exams have the same date/time, their ordering remains deterministic.
- Loading data and empty states are handled without errors.

**Countdown format:**

`02 يوم : 05 ساعة : 32 دقيقة : 18 ثانية`

Use Arabic labels and numerals consistently throughout the interface.

## Feature 3: Delete an Exam

Students can delete exams they no longer need.

**Acceptance criteria:**

- Every exam card has a delete action.
- Deleting an exam requires confirmation to prevent accidental deletion.
- Confirmation clearly identifies the subject being deleted.
- Confirming deletes the record from Supabase.
- Canceling leaves the exam unchanged.
- The list updates immediately after successful deletion.
- Deletion errors are communicated clearly.
- Students cannot delete another student's exam.

**UI text:**

- Delete action: `حذف`
- Confirmation: `متأكد إنك عايز تحذف الامتحان ده؟`
- Confirm: `أيوه، احذف`
- Cancel: `لأ، رجوع`

## Feature 4: Automatically Complete Finished Exams

An exam becomes completed when its scheduled date/time has passed.

**Acceptance criteria:**

- Completion is derived from the exam timestamp and current time.
- No manual completion action is required.
- Completed exams move below all upcoming exams.
- Completed exams remain visible.
- Completed cards have a clear visual distinction.
- Completed exams do not display a running countdown.
- They display a completion indicator instead.
- A completed exam remains completed after refreshing or reopening the application.
- The application does not need a scheduled backend job to mark exams completed.

**UI text:**

- Section title: `الامتحانات الجاية`
- Completed section: `امتحانات خلصت`
- Completion badge: `خلص الامتحان`

**Sorting:**

1. Upcoming exams: ascending by exam timestamp.
2. Completed exams: descending by exam timestamp (most recently completed first).

## Feature 5: Persistent Data

Exam records must survive page refreshes and browser restarts.

**Acceptance criteria:**

- Supabase is the source of truth for exam records.
- Anonymous authentication is established automatically.
- The session persists across normal browser restarts.
- On application startup, the current anonymous user's exams are fetched.
- Only exams belonging to the current authenticated user are accessible.
- No localStorage-only implementation is accepted.
- Loading, authentication, and network errors are handled.
- A student opening the app in the same browser profile can retrieve their previous records.

**Important limitation:** Anonymous accounts are tied to their browser session. Clearing browser data or losing the anonymous session can make the existing records inaccessible. Cross-device synchronization and account recovery are not part of this MVP.

---

# 3. Screen Layout and UI Requirements

## 3.1 Design Direction

- Dark interface.
- Clean, modern, minimal appearance.
- Mobile-first responsive layout.
- Arabic RTL everywhere.
- Clear visual hierarchy.
- Comfortable touch targets.
- No unnecessary animations or visual clutter.
- Fast initial loading.
- Avoid excessive gradients, glass effects, and decorative elements.

Suggested visual direction:

- Background: very dark charcoal.
- Cards: slightly lighter charcoal.
- Primary accent: electric purple or violet.
- Primary text: off-white.
- Secondary text: muted grey.
- Completed state: muted green or neutral grey.

Use a consistent spacing and typography system.

Use an Arabic-friendly font such as Cairo or IBM Plex Sans Arabic, with a suitable fallback.

## 3.2 Main Screen

The application has one primary screen.

### Header

- Application name: `امتحاناتي`
- Small supporting text: `كل امتحاناتك في مكان واحد`
- A compact logo or simple calendar icon.

### Summary Area

Display:

- Number of upcoming exams.
- Number of completed exams.

Example:

`عندك ٤ امتحانات جاية`

This summary is optional visual information derived from the existing exam data; it does not require additional database fields.

### Add Exam Action

A prominent button:

`+ ضيف امتحان`

The form can appear as a modal or bottom sheet on mobile.

### Upcoming Exams Section

Title: `الامتحانات الجاية`

Each exam card contains:

- Subject name.
- Date and time.
- Live countdown.
- Delete action.

The countdown should be the most visually prominent element on the card.

### Completed Exams Section

Title: `امتحانات خلصت`

Each card contains:

- Subject name.
- Exam date and time.
- `خلص الامتحان` indicator.
- Delete action.

Completed cards should be visually quieter than upcoming cards.

### Empty State

When the student has no exams:

- Icon or simple illustration.
- Text: `لسه مفيش امتحانات عندك`
- Supporting text: `ضيف أول امتحان وهنفكرك فاضل عليه قد إيه`
- Button: `+ ضيف أول امتحان`

Do not show an empty completed section when there are no completed exams.

## 3.3 Mobile Requirements

- RTL layout.
- Single-column cards.
- No horizontal scrolling.
- Form fields should be comfortable to operate with one hand.
- Buttons should have touch-friendly dimensions (minimum 44 × 44 CSS pixels).
- Countdown must remain readable on narrow screens.
- The add button should be easy to find.
- Modals must fit within the viewport and allow scrolling when necessary.

## 3.4 Responsive Desktop

- Center the main content.
- Use a reasonable maximum content width.
- Preserve the same information hierarchy.
- Do not introduce unnecessary desktop-only functionality.

---

# 4. Technical Architecture

## 4.1 Fixed Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend / Database | Supabase |
| Authentication | Supabase Anonymous Auth |
| Security | PostgreSQL Row Level Security |
| Source Control | GitHub |
| Deployment | Vercel |

Do not replace these technologies or introduce another backend.

## 4.2 Architecture Principles

- Use Next.js App Router.
- Use TypeScript strict mode.
- Use Supabase as the persistent data store.
- Use `@supabase/ssr` for Supabase integration with Next.js.
- Separate browser and server Supabase clients.
- Persist anonymous authentication securely using the recommended Supabase SSR cookie-based session approach.
- Establish an anonymous session automatically if one does not exist.
- Use server-side authentication verification for protected server operations.
- Use RLS as the actual data security boundary.
- Never expose the Supabase service-role key to the browser.
- Keep components small and maintainable.
- Avoid unnecessary dependencies and abstractions.

## 4.3 Suggested Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── exams/
│   │   ├── ExamCard.tsx
│   │   ├── ExamList.tsx
│   │   ├── AddExamForm.tsx
│   │   ├── DeleteExamDialog.tsx
│   │   ├── Countdown.tsx
│   │   └── EmptyState.tsx
│   │
│   └── ui/
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── exams.ts
│   ├── time.ts
│   └── types.ts
│
└── proxy.ts
```

This is a suggested structure, not a requirement to create empty files unnecessarily. Use the current Next.js conventions for request/session refresh and adapt the structure if the installed Next.js version requires it.

---

# 5. Database Design

## 5.1 Table: `exams`

Create one table named `exams`.

| Column | Type | Constraints |
|---|---|---|
| id | uuid | Primary key, default gen_random_uuid() |
| user_id | uuid | NOT NULL, references auth.users(id), ON DELETE CASCADE |
| subject | text | NOT NULL, maximum 80 characters |
| exam_at | timestamptz | NOT NULL |
| created_at | timestamptz | NOT NULL, default now() |

Add a database check constraint preventing empty or whitespace-only subjects and enforcing the 80-character limit.

Add an index on `(user_id, exam_at)` to support efficient per-user retrieval and chronological sorting.

Do not store:

- Remaining countdown seconds.
- Days/hours/minutes.
- Completion status.
- A separate completed timestamp.

These values are derived from `exam_at`.

## 5.2 Date and Time Handling

- Accept the exam date and time through native date/time inputs.
- Interpret the input in the student's device timezone.
- Convert the selected date/time into a valid ISO timestamp before storing it.
- Store the timestamp as `timestamptz`.
- Convert it back to the device's local timezone for display.
- Use a single consistent time-calculation utility.
- Do not manually concatenate date strings into timestamps without handling timezone conversion.
- Avoid date-only parsing behavior that can accidentally shift the displayed calendar day.

The MVP targets Egyptian students, so test the date/time flow using the `Africa/Cairo` timezone.

---

# 6. Authentication and Row Level Security

## 6.1 Anonymous Authentication

Enable Anonymous Sign-Ins in the Supabase dashboard.

Expected behavior:

1. Student opens the app.
2. Application checks for an existing Supabase session.
3. If a valid session exists, reuse it.
4. Otherwise, sign in anonymously.
5. Retrieve the user's authenticated ID.
6. Use this ID when inserting exams.
7. Fetch only records belonging to this user.

There is no registration or login screen.

Use Supabase's supported anonymous authentication flow. Do not create custom user IDs in the browser.

## 6.2 Row Level Security

Enable RLS on `public.exams`.

Create these policies:

### SELECT

A user can read only their own exams.

```sql
create policy "Users can read their own exams"
on public.exams
for select
to authenticated
using ((select auth.uid()) = user_id);
```

### INSERT

A user can insert an exam only when its `user_id` matches their authenticated ID.

```sql
create policy "Users can insert their own exams"
on public.exams
for insert
to authenticated
with check ((select auth.uid()) = user_id);
```

### DELETE

A user can delete only their own exams.

```sql
create policy "Users can delete their own exams"
on public.exams
for delete
to authenticated
using ((select auth.uid()) = user_id);
```

No UPDATE policy is needed for the MVP.

**Security requirements:**

- RLS must be enabled.
- Do not rely exclusively on frontend filtering.
- Do not expose service-role credentials.
- Use the authenticated user's ID when creating records.
- Verify that unauthenticated requests cannot access the table.
- Verify that one anonymous user cannot read or delete another user's records.
- Anonymous users use the `authenticated` database role after signing in anonymously; policies must account for this.

---

# 7. Environment Variables

Create `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Use the current Supabase publishable key if the project uses the newer key format. The legacy anon key is acceptable if that is what the project provides.

Requirements:

- Never commit `.env.local`.
- Include `.env.example` in Git.
- Never use the service-role key in client-side code.
- Configure the same public environment variables in Vercel.
- Configure the production domain in Supabase authentication settings where required.
- Ensure anonymous sign-in is enabled in the Supabase project.

---

# 8. Error Handling and Loading States

The application must handle:

| Situation | Expected behavior |
|---|---|
| Initial loading | Show a lightweight loading state |
| No exams | Show empty state |
| Failed initial fetch | Show error and retry option |
| Failed insertion | Keep form data and show error |
| Failed deletion | Keep exam visible and show error |
| Session initialization failure | Show an understandable error and retry option |
| No internet connection | Avoid pretending an operation succeeded |
| Empty subject | Prevent submission |
| Invalid date/time | Prevent submission |

All user-facing messages must be in Egyptian Arabic.

Do not silently swallow errors.

---

# 9. Performance and Quality Requirements

- Mobile-first responsive implementation.
- No unnecessary third-party libraries.
- Countdown updates every second without re-fetching database records every second.
- Use one shared clock/timer mechanism rather than creating an independent interval for every card.
- Clean up intervals when components unmount.
- Derive completed status and ordering from the current time.
- Avoid unnecessary full-page re-renders.
- No horizontal overflow at mobile widths.
- No hydration errors.
- TypeScript strict checks must pass.
- ESLint must pass.
- Production build must pass.

---

# 10. Out of Scope

Do not implement any of the following in the MVP:

- Email registration or login.
- Password authentication.
- Social login.
- Notifications.
- Push notifications.
- Email reminders.
- WhatsApp integration.
- Exam sharing.
- Public exam links.
- Friends or classmates.
- Group exams.
- Calendar synchronization.
- Editing existing exams.
- Exam notes or attachments.
- Subject categories or colors.
- Study plans.
- Progress tracking.
- AI-generated schedules.
- Analytics dashboards.
- Subscription or payment features.
- Cross-device account recovery.
- Offline database synchronization.

Do not add features simply because they might be useful in the future.

---

# 11. Definition of Done

The MVP is complete when:

- [ ] A student can open the application without registration.
- [ ] An anonymous session is established automatically.
- [ ] A student can add an exam.
- [ ] Exams appear sorted by nearest upcoming date.
- [ ] Every upcoming exam has a working second-by-second countdown.
- [ ] Finished exams automatically move to the completed section.
- [ ] A student can delete an exam.
- [ ] Exam data persists after refresh and browser restart.
- [ ] RLS prevents access to another user's exams.
- [ ] The UI works correctly in Arabic RTL.
- [ ] Mobile layout works without horizontal scrolling.
- [ ] Loading and error states are implemented.
- [ ] TypeScript checks pass.
- [ ] ESLint passes.
- [ ] Production build succeeds.
- [ ] The project is pushed to GitHub.
- [ ] The application is deployed successfully on Vercel.

---

# 12. Product Assumptions

The following assumptions are intentional MVP decisions:

1. **One anonymous identity per browser session:** Students do not need accounts, but their records are associated with a Supabase anonymous user.
2. **Same-browser persistence:** Closing and reopening the browser preserves data as long as the session remains available.
3. **No account recovery:** Clearing browser data or losing the anonymous identity can result in losing access to previously saved exams.
4. **Device timezone:** Exam input and display use the device's local timezone. Egypt's `Africa/Cairo` timezone is the primary testing target.
5. **Past exams are allowed:** Adding an exam whose time has already passed creates a completed exam.
6. **No editing:** Students can add and delete exams, but cannot modify existing ones.
7. **Completed exams are retained:** They remain visible until manually deleted.
8. **One primary screen:** The entire MVP lives on a single page, with forms and confirmation dialogs layered over it.
9. **No server-side scheduled tasks:** Completion is calculated dynamically from the exam timestamp.
10. **No real-time database subscriptions:** A student's own actions update the interface locally; no cross-device or multi-session synchronization is promised.

**Final product principle:** Keep the app focused on one job: helping students know exactly how much time remains until their next exam.
