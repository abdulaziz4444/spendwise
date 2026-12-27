import ExpenseForm from "@/components/expenses/ExpenseForm";
import { createExpense } from "@/lib/actions/expenses";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Add expense",
};

export default async function NewExpensePage() {
  await requireUser();

  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name")
    .order("name");

  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Karachi",
  });

  return (
    <main className="mx-auto w-full max-w-lg px-5 py-8 sm:py-12">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Add expense</h1>
      <ExpenseForm
        action={createExpense}
        categories={categories ?? []}
        today={today}
      />{" "}
    </main>
  );
}
