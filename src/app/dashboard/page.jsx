import LogoutButton from "@/components/auth/LogoutButton";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getExpenses } from "@/lib/data/expenses";
import ExpenseList from "@/components/expenses/ExpenseList";
import MonthSummary from "@/components/dashboard/MonthSummary";
import { getMonthSummary } from "@/lib/data/summary";
import Link from "next/link";
import FlashMessage from "@/components/ui/FlashMessage";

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
    <main className="max-w-4xl p-8 mx-auto">
      <div className="flex gap-6 items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <LogoutButton />
        <Link
          href="/"
          className="border px-3 py-1 rounded-lg text-sm hover:bg-gray-100"
        >
          Home
        </Link>
      </div>

      {saved === "1" && <FlashMessage message="Expense Saved." />}

      <p className="mt-4 text-gray-600">Welcome, {name}.</p>

      {summary.error ? (
        <p className="mt-4 text-sm text-red-600">{summary.error}</p>
      ) : (
        <MonthSummary
          rows={summary.rows}
          total={summary.total}
          count={summary.count}
          from={summary.from}
        />
      )}
      <p className="mt-2 text-sm text-gray-500">
        Session expires:{" "}
        {new Intl.DateTimeFormat("en-GB", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(user.exp * 1000))}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Expenses recorded: {expensesCount ?? 0}
      </p>

      <Link
        href="/expenses/new"
        className="mt-4 inline-block rounded-md bg-black px-4 py-2 text-sm text-white"
      >
        + Add expense
      </Link>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent expenses</h2>
        <Link href="/expenses" className="text-sm underline">
          View all
        </Link>
      </div>

      {expensesError ? (
        <p className="mt-2 text-sm text-red-600">{expensesError}</p>
      ) : (
        <ExpenseList expenses={recentExpenses} />
      )}

      <h2 className="mt-8 text-lg font-semibold">Categories</h2>
      
      {error && (
        <p className="mt-2 text-sm text-red-600">Could not load categories.</p>
      )}

      {!error && categories.length === 0 && (
        <p className="mt-2 text-sm text-gray-500">No categories yet.</p>
      )}

      {!error && categories.length > 0 && (
        <ul className="mt-2 list-disc pl-6">
          {categories.map((category) => (
            <li key={category.id}>{category.name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
