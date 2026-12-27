import Link from "next/link";
import ExpenseList from "@/components/expenses/ExpenseList";
import { buttonVariants } from "@/components/ui/button";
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
    <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
        <Link href="/expenses/new" className={buttonVariants()}>
          Add expense
        </Link>
      </div>

      {error ? (
        <p className="mt-4 text-sm text-destructive">{error}</p>
      ) : (
        <ExpenseList expenses={expenses} />
      )}
    </main>
  );
}
