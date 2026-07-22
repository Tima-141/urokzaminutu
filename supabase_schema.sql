-- ==========================================
-- УрокЗаМинуту — Supabase Schema
-- ==========================================

-- 1. Старая таблица
drop table if exists public.lesson_history cascade;
drop table if exists public.daily_usage cascade;

-- 2. История уроков
create table public.lesson_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  grade text not null,
  topic text not null,
  level text not null,
  duration text not null,
  goal text not null,
  result jsonb not null,
  created_at timestamp with time zone default now() not null
);

create index idx_lesson_history_user on public.lesson_history(user_id, created_at desc);

alter table public.lesson_history enable row level security;

create policy "Users can view own lessons" on public.lesson_history for select using (auth.uid() = user_id);
create policy "Users can insert own lessons" on public.lesson_history for insert with check (auth.uid() = user_id);
create policy "Users can delete own lessons" on public.lesson_history for delete using (auth.uid() = user_id);

-- 3. Дневной лимит генераций
create table public.daily_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  date date not null default current_date,
  count int not null default 0,
  unique(user_id, date)
);

alter table public.daily_usage enable row level security;

create policy "Users can view own usage" on public.daily_usage for select using (auth.uid() = user_id);
create policy "Users can insert own usage" on public.daily_usage for insert with check (auth.uid() = user_id);
create policy "Users can update own usage" on public.daily_usage for update using (auth.uid() = user_id);
