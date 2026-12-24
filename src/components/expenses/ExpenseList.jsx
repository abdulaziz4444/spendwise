import DeleteExpenseButton from "@/components/expenses/DeleteExpenseButton";
import { formatDate, formatMoney } from "@/lib/format";
import Link from "next/link";

export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return <p className="mt-2 text-sm text-gray-500">No expenses yet.</p>;
  }

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );

  return (
    <div className="mt-2 overflow-x-auto rounded-md border">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="px-4 py-2 font-medium">Date</th>
            <th className="px-4 py-2 font-medium">Category</th>
            <th className="px-4 py-2 font-medium">Note</th>
            <th className="px-4 py-2 text-right font-medium">Amount</th>
            <th className="px-4 py-2">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="border-t">
              <td className="px-4 py-2">{formatDate(expense.spent_on)}</td>
              <td className="px-4 py-2">
                {expense.category?.name ?? (
                  <span className="text-gray-400">Uncategorized</span>
                )}
              </td>
              <td className="px-4 py-2 text-gray-600">
                {expense.note ?? "—"}
                {expense.receipt_path && (
                  <span className="ml-2" title="Has receipt">
                    📎
                  </span>
                )}
              </td>
              <td className="px-4 py-2 text-right tabular-nums">
                {formatMoney(expense.amount)}
              </td>
              <td className="px-4 py-2 text-right">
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
          <tr>
            <td className="px-4 py-2" colSpan={3}>
              Total
            </td>
            <td className="px-4 py-2 text-right tabular-nums">
              {formatMoney(total)}
            </td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
