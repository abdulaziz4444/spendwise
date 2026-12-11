create policy "Users can view their own categories"
on public.categories
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own categories"
on public.categories
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own categories"
on public.categories
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own categories"
on public.categories
for delete
to authenticated
using ((select auth.uid()) = user_id);