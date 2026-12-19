-- Abjad tables. Run once in the Supabase SQL editor (or through the Supabase connector).
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  name text,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null references auth.users on delete cascade,
  sub jsonb not null,
  hour int not null default 17 check (hour between 0 and 23),
  tz text not null default 'Asia/Dubai',
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists "own reminders" on public.push_subs;
create policy "own reminders" on public.push_subs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
