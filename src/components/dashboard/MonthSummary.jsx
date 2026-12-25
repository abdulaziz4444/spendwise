import { formatDate, formatMoney } from "@/lib/format";

export default function MonthSummary({ rows, total, count, from }) {
  const monthLabel = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(from));

  return (
    <section className="mt-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-md border p-4">
          <p className="text-sm text-gray-500">Spent in {monthLabel}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">
            {formatMoney(total)}
          </p>
        </div>
        <div className="rounded-md border p-4">
          <p className="text-sm text-gray-500">Expenses this month</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{count}</p>
        </div>

        <div className="rounded-md border p-4">
          <p className="text-sm text-gray-500">Average per expense</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">
            {formatMoney(count > 0 ? total / count : 0)}
          </p>
        </div>
      </div>

      <h2 className="mt-8 text-lg font-semibold">By category</h2>

      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-gray-500">
          No expenses since {formatDate(from)}.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {rows.map((row) => {
            const percent =
              total > 0 ? Math.round((row.total / total) * 100) : 0;

            return (
              <li key={row.categoryName}>
                <div className="flex justify-between text-sm">
                  <span>
                    {row.categoryName}{" "}
                    <span className="text-gray-400">({row.count})</span>
                  </span>
                  <span className="tabular-nums">
                    {formatMoney(row.total)} · {percent}%
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-black"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
