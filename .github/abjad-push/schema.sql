-- Abjad tables. Run once in the Supabase SQL editor (or through the Supabase connector).
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  name text,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null references auth.users on delete cascade,
  sub jsonb not null,
  hour int not null default 17 check (hour between 0 and 23),
  tz text not null default 'Asia/Dubai',
  created_at timestamptz not null default now()
);
create index if not exists push_subs_user_id_idx on public.push_subs(user_id);
alter table public.push_subs enable row level security;
drop policy if exists "own reminders" on public.push_subs;
create policy "own reminders" on public.push_subs for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
