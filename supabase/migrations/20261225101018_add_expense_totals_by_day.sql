create or replace function public.expense_totals_by_day(p_from date, p_to date)
returns table (spent_on date, total numeric)
language sql
stable
security invoker
set search_path = ''
as $$
  select e.spent_on, sum(e.amount) as total
  from public.expenses e
  where e.spent_on between p_from and p_to
  group by e.spent_on
  order by e.spent_on;
$$;

revoke execute on function public.expense_totals_by_day(date, date) from public, anon;
grant execute on function public.expense_totals_by_day(date, date) to authenticated;