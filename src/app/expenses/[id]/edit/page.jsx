import { notFound } from "next/navigation";
import ExpenseForm from "@/components/expenses/ExpenseForm";
import { updateExpense } from "@/lib/actions/expenses";
import { requireUser } from "@/lib/auth";
import { getExpenseById } from "@/lib/data/expenses";
import { createClient } from "@/lib/supabase/server";
import { formatMoney } from "@/lib/format";

export async function generateMetadata({ params }) {
  const { id } = await params
  const expense = await getExpenseById(id)

  return {
        title: expense ? `Edit ${formatMoney(expense.amount)}` : "Expense not found",

  }
};

export default async function EditExpensePage({ params }) {
  await requireUser();
  const { id } = await params;

  const expense = await getExpenseById(id);
  if (!expense) {
    notFound();
  }

  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name")
    .order("name");

  const updateThisExpense = updateExpense.bind(null, expense.id);

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Edit expense</h1>
      <ExpenseForm
        action={updateThisExpense}
        categories={categories ?? []}
        expense={expense}
        submitLabel="Save changes"
      />
    </main>
  );
}