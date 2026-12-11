create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  category_id uuid
    references public.categories (id) on delete set null,
  amount numeric(12, 2) not null check (amount > 0),
  spent_on date not null default current_date,
  note text check (char_length(note) <= 200),
  created_at timestamptz not null default now()
);

create index expenses_user_id_spent_on_idx
  on public.expenses (user_id, spent_on desc);

create index expenses_category_id_idx
  on public.expenses (category_id);

alter table public.expenses enable row level security;

grant select, insert, update, delete on table public.expenses to authenticated;

create policy "Users can view their own expenses"
on public.expenses
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own expenses"
on public.expenses
for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and (
    category_id is null
    or exists (
      select 1 from public.categories c
      where c.id = category_id
        and c.user_id = (select auth.uid())
    )
  )
);

create policy "Users can update their own expenses"
on public.expenses
for update
to authenticated
using ((select auth.uid()) = user_id)
with check (
  (select auth.uid()) = user_id
  and (
    category_id is null
    or exists (
      select 1 from public.categories c
      where c.id = category_id
        and c.user_id = (select auth.uid())
    )
  )
);

create policy "Users can delete their own expenses"
on public.expenses
for delete
to authenticated
using ((select auth.uid()) = user_id);