-- Таблица истории генераций
create table if not exists public.lesson_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  subject text,
  grade text,
  topic text,
  level text,
  duration text,
  goal text,
  result jsonb,
  created_at timestamp with time zone default now()
);

-- RLS включить
alter table public.lesson_history enable row level security;

-- Политика: пользователь видит только свои записи
create policy "Users see own history"
  on public.lesson_history for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
