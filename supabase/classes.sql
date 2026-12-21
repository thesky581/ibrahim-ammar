-- Abjad classes: a teacher makes a class and gets a join code; a student joins with the code.
-- Only after joining can that teacher read the student's progress (read only).
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users on delete cascade,
  teacher_name text,
  name text not null check (length(trim(name)) between 1 and 60),
  code text not null unique default upper(substr(translate(encode(extensions.gen_random_bytes(9), 'base64'), '+/=0O1Il', 'XYZWKMNP'), 1, 6)),
  created_at timestamptz not null default now()
);
create index if not exists classes_teacher_idx on public.classes(teacher_id);

create table if not exists public.class_members (
  class_id uuid not null references public.classes on delete cascade,
  student_id uuid not null references auth.users on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);
create index if not exists class_members_student_idx on public.class_members(student_id);

alter table public.classes enable row level security;
alter table public.class_members enable row level security;

-- helpers live in a private schema, so they are not part of the public API
create schema if not exists abjad_private;
revoke all on schema abjad_private from public, anon;
grant usage on schema abjad_private to authenticated;
create or replace function abjad_private.is_teacher_of(cid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.classes c where c.id = cid and c.teacher_id = (select auth.uid()));
$$;
create or replace function abjad_private.in_class(cid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.class_members m where m.class_id = cid and m.student_id = (select auth.uid()));
$$;
create or replace function abjad_private.teaches(sid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.class_members m join public.classes c on c.id = m.class_id
                 where m.student_id = sid and c.teacher_id = (select auth.uid()));
$$;
revoke execute on all functions in schema abjad_private from public, anon;
grant execute on all functions in schema abjad_private to authenticated;

-- the teacher/student role is only for the screens; access is decided by class membership below
drop policy if exists "teacher owns class" on public.classes;
create policy "teacher owns class" on public.classes for all to authenticated
  using ((select auth.uid()) = teacher_id) with check ((select auth.uid()) = teacher_id);
drop policy if exists "student sees own class" on public.classes;
create policy "student sees own class" on public.classes for select to authenticated using (abjad_private.in_class(id));
drop policy if exists "see members" on public.class_members;
create policy "see members" on public.class_members for select to authenticated
  using ((select auth.uid()) = student_id or abjad_private.is_teacher_of(class_id));
drop policy if exists "leave or remove" on public.class_members;
create policy "leave or remove" on public.class_members for delete to authenticated
  using ((select auth.uid()) = student_id or abjad_private.is_teacher_of(class_id));

-- teachers can read (never change) the progress of students in their classes
drop policy if exists "teacher reads class progress" on public.progress;
create policy "teacher reads class progress" on public.progress for select to authenticated using (abjad_private.teaches(user_id));

-- joining happens only through this function, with the right code
create or replace function public.abjad_join_class(join_code text) returns table (class_name text, teacher text)
language plpgsql security definer set search_path = '' as $$
declare c public.classes;
begin
  if (select auth.uid()) is null then raise exception 'Sign in first.'; end if;
  select * into c from public.classes where code = upper(trim(join_code));
  if c.id is null then raise exception 'No class has this code. Check it with your teacher.'; end if;
  if c.teacher_id = (select auth.uid()) then raise exception 'This is your own class.'; end if;
  insert into public.class_members (class_id, student_id) values (c.id, (select auth.uid())) on conflict do nothing;
  return query select c.name, c.teacher_name;
end $$;
revoke execute on function public.abjad_join_class(text) from public, anon;
grant execute on function public.abjad_join_class(text) to authenticated;

-- live view: while a student in a class is in a lesson, their phone keeps one row here up to date
-- (the question screen as it looks now); their teacher reads it live, nobody else can
create table if not exists public.live_state (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  state jsonb not null check (pg_column_size(state) < 200000),
  updated_at timestamptz not null default now()
);
alter table public.live_state enable row level security;
drop policy if exists "own live screen" on public.live_state;
create policy "own live screen" on public.live_state for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "teacher watches class" on public.live_state;
create policy "teacher watches class" on public.live_state for select to authenticated using (abjad_private.teaches(user_id));
alter publication supabase_realtime add table public.live_state;
