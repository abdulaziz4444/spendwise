import { notFound } from "next/navigation";
import ExpenseForm from "@/components/expenses/ExpenseForm";
import { updateExpense } from "@/lib/actions/expenses";
import { requireUser } from "@/lib/auth";
import { getExpenseById } from "@/lib/data/expenses";
import { createClient } from "@/lib/supabase/server";
import { formatMoney } from "@/lib/format";
import { getReceiptUrl } from "@/lib/data/receipts";
import ReceiptUpload from "@/components/expenses/ReceiptUpload";
import RemoveReceiptButton from "@/components/expenses/RemoveReceiptButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const expense = await getExpenseById(id);

  return {
    title: expense
      ? `Edit ${formatMoney(expense.amount)}`
      : "Expense not found",
  };
}

export default async function EditExpensePage({ params }) {
  const user = await requireUser();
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
  const receiptUrl = await getReceiptUrl(expense.receipt_path);

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Edit expense</h1>
      <ExpenseForm
        action={updateThisExpense}
        categories={categories ?? []}
        expense={expense}
        submitLabel="Save changes"
      />

      <section className="mt-10 border-t pt-6">
        <h2 className="text-lg font-semibold">Receipt</h2>

        {receiptUrl ? (
          <a
            href={receiptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm underline"
          >
            View receipt
          </a>
        ) : null}

        {receiptUrl && <RemoveReceiptButton expenseId={expense.id} />}

        {receiptUrl ? null : (
          <p className="mt-2 text-sm text-gray-500">No receipt yet.</p>
        )}

        <ReceiptUpload
          userId={user.sub}
          expenseId={expense.id}
          hasReceipt={Boolean(expense.receipt_path)}
        />
      </section>
    </main>
  );
}
