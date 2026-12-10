create table public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 50),
  created_at timestamptz not null default now(),
  unique (user_id, name)
);

alter table public.categories enable row level security;

grant select, insert, update, delete on table public.categories to authenticated;