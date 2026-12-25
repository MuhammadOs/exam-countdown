-- Exam Countdown: allow editing UPCOMING exams (change after v1, Mo's request).
-- Run once in Supabase → SQL Editor → New query → Run. (schema.sql already includes this for new projects.)

-- A student can edit only their own exams, and only while the exam is still upcoming.
drop policy if exists "Users can update their own upcoming exams" on public.exams;
create policy "Users can update their own upcoming exams"
on public.exams for update to authenticated
using ((select auth.uid()) = user_id and exam_at > now())
with check ((select auth.uid()) = user_id);

-- Only the subject and the date/time can change (never user_id, id or created_at).
revoke update on public.exams from authenticated;
grant update (subject, exam_at) on public.exams to authenticated;
