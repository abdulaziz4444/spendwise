import Link from "next/link";
import ExpenseList from "@/components/expenses/ExpenseList";
import { requireUser } from "@/lib/auth";
import { getExpenses } from "@/lib/data/expenses";

export const metadata = {
  title: "Expenses",
};

export default async function ExpensesPage() {
  await requireUser();
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Karachi",
  });
  const firstDayOfMonth = `${today.slice(0, 8)}01`;

  const { expenses, error } = await getExpenses({ from: firstDayOfMonth });
  return (
    <main className="mx-auto max-w-4xl p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Expenses</h1>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm underline">
            Dashboard
          </Link>
          <Link
            href="/expenses/new"
            className="rounded-md bg-black px-4 py-2 text-sm text-white"
          >
            + Add expense
          </Link>
        </div>
      </div>

      {error ? (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      ) : (
        <ExpenseList expenses={expenses} />
      )}
    </main>
  );
}
