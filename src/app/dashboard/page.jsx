import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getExpenses } from "@/lib/data/expenses";
import ExpenseList from "@/components/expenses/ExpenseList";
import MonthSummary from "@/components/dashboard/MonthSummary";
import { getMonthSummary } from "@/lib/data/summary";
import Link from "next/link";
import FlashMessage from "@/components/ui/FlashMessage";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage({ searchParams }) {
  const user = await requireUser();
  const { saved } = await searchParams;

  const name = user.user_metadata?.name ?? user.email;

  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, name")
    .order("name");

  const { count: expensesCount } = await supabase
    .from("expenses")
    .select("*", { count: "exact", head: true });

    const { expenses: recentExpenses, error: expensesError } =
    await getExpenses({ limit: 5 });

  const summary = await getMonthSummary();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Welcome, {name}.</p>
        </div>
        <Link href="/expenses/new" className={buttonVariants()}>
          Add expense
        </Link>
      </div>

      {saved === "1" && <FlashMessage message="Expense Saved." />}

      {summary.error ? (
        <p className="mt-4 text-sm text-destructive">{summary.error}</p>
      ) : (
        <MonthSummary
          rows={summary.rows}
          total={summary.total}
          count={summary.count}
          from={summary.from}
        />
      )}

      <div className="mt-12 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold">Recent expenses</h2>
        <Link href="/expenses" className="text-sm font-semibold text-primary underline underline-offset-4">
          View all
        </Link>
      </div>

      {expensesError ? (
        <p className="mt-2 text-sm text-destructive">{expensesError}</p>
      ) : (
        <ExpenseList expenses={recentExpenses} />
      )}

      <h2 className="mt-12 text-lg font-semibold">Categories</h2>
      
      {error && (
        <p className="mt-2 text-sm text-destructive">Could not load categories.</p>
      )}

      {!error && categories.length === 0 && (
        <p className="mt-2 text-sm text-muted-foreground">No categories yet.</p>
      )}

      {!error && categories.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {categories.map((category) => (
            <li
              key={category.id}
              className="rounded-md bg-muted px-3 py-1.5 text-sm"
            >
              {category.name}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t pt-4 text-sm text-muted-foreground">
        <p>Expenses recorded: {expensesCount ?? 0}</p>
        <p>
          Session expires:{" "}
          {new Intl.DateTimeFormat("en-GB", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(new Date(user.exp * 1000))}
        </p>
      </div>
    </main>
  );
}
