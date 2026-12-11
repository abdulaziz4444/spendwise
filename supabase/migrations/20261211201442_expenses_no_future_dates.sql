alter table public.expenses
  add constraint expenses_spent_on_not_future
  check (spent_on <= current_date + 1);