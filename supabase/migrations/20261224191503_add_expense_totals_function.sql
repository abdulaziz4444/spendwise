create or replace function public.expense_totals_by_category(
  p_from date,
  p_to date
)
returns table (
  category_name text,
  total numeric,
  expense_count bigint
)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    coalesce(c.name, 'Uncategorized') as category_name,
    sum(e.amount) as total,
    count(*) as expense_count
  from public.expenses e
  left join public.categories c on c.id = e.category_id
  where e.spent_on between p_from and p_to
  group by coalesce(c.name, 'Uncategorized')
  order by total desc;
$$;

revoke execute on function public.expense_totals_by_category(date, date)
  from public, anon;

grant execute on function public.expense_totals_by_category(date, date)
  to authenticated;