import DeleteExpenseButton from "@/components/expenses/DeleteExpenseButton";
import { formatDate, formatMoney } from "@/lib/format";
import { Paperclip } from "lucide-react";
import Link from "next/link";

export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return <p className="mt-2 text-sm text-muted-foreground">No expenses yet.</p>;
  }

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );

  return (
    <div className="relative mt-4 overflow-x-auto rounded-lg border">
      <table className="w-full min-w-xl text-sm">
        <thead className="bg-muted text-left text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Note</th>
            <th className="px-4 py-3 text-right font-medium">Amount</th>
            <th className="px-4 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="border-t">
              <td className="px-4 py-3 whitespace-nowrap">{formatDate(expense.spent_on)}</td>
              <td className="px-4 py-3">
                {expense.category?.name ?? (
                  <span className="text-muted-foreground">Uncategorized</span>
                )}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {expense.note ?? "—"}
                {expense.receipt_path && (
                  <span className="ml-2 inline-block align-middle" title="Has receipt">
                    <Paperclip className="size-3.5" aria-label="Has receipt" />
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-right font-medium whitespace-nowrap tabular-nums">
                {formatMoney(expense.amount)}
              </td>
              <td className="px-4 py-3 text-right">
                <div className="flex items-center justify-end gap-3">
                  <Link
                    href={`/expenses/${expense.id}/edit`}
                    className="text-sm hover:underline"
                  >
                    Edit
                  </Link>
                  <DeleteExpenseButton expenseId={expense.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t font-semibold">
            <td className="px-4 py-3" colSpan={3}>
              Total
            </td>
            <td className="px-4 py-3 text-right tabular-nums">
              {formatMoney(total)}
            </td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
