create or replace function public.create_default_categories()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.categories (user_id, name)
  values
    (new.id, 'Food'),
    (new.id, 'Transport'),
    (new.id, 'Bills'),
    (new.id, 'Shopping'),
    (new.id, 'Other');

  return new;
end;
$$;

revoke execute on function public.create_default_categories()
  from public, anon, authenticated;

create trigger on_auth_user_created_add_categories
  after insert on auth.users
  for each row
  execute function public.create_default_categories();

insert into public.categories (user_id, name)
select u.id, d.name
from auth.users u
cross join (
  values ('Food'), ('Transport'), ('Bills'), ('Shopping'), ('Other')
) as d(name)
on conflict (user_id, name) do nothing;