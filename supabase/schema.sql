-- Exam Countdown: database schema (spec sections 5 and 6)
-- Run once in Supabase → SQL Editor → New query → Run.

create table if not exists public.exams (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject     text not null,
  exam_at     timestamptz not null,
  created_at  timestamptz not null default now(),
  -- no empty or whitespace-only subjects, 80 characters at most
  constraint exams_subject_check check (char_length(btrim(subject)) between 1 and 80)
);

-- one student's exams, in date order
create index if not exists exams_user_id_exam_at_idx on public.exams (user_id, exam_at);

-- Row Level Security: each student sees and deletes only their own exams.
-- Anonymous users get the "authenticated" role after signInAnonymously().
alter table public.exams enable row level security;

drop policy if exists "Users can read their own exams" on public.exams;
create policy "Users can read their own exams"
on public.exams for select to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own exams" on public.exams;
create policy "Users can insert their own exams"
on public.exams for insert to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own exams" on public.exams;
create policy "Users can delete their own exams"
on public.exams for delete to authenticated
using ((select auth.uid()) = user_id);

-- Edit: only your own exams, only while still upcoming (added after v1, same as 002-edit-exams.sql).
drop policy if exists "Users can update their own upcoming exams" on public.exams;
create policy "Users can update their own upcoming exams"
on public.exams for update to authenticated
using ((select auth.uid()) = user_id and exam_at > now())
with check ((select auth.uid()) = user_id);

-- Visitors who are not signed in get nothing at all. Signed-in students can change only subject and exam_at.
revoke all on public.exams from anon;
revoke update on public.exams from authenticated;
grant select, insert, delete on public.exams to authenticated;
grant update (subject, exam_at) on public.exams to authenticated;
