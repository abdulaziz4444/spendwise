import { formatDate, formatMoney } from "@/lib/format";

export default function MonthSummary({ rows, total, count, from }) {
  const monthLabel = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(from));

  return (
    <section className="mt-8 grid rounded-lg border md:grid-cols-2">
      <div className="p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">Spent in {monthLabel}</p>
        <p className="mt-1 text-4xl font-bold tracking-tight break-words tabular-nums">
          {formatMoney(total)}
        </p>

        <dl className="mt-8 text-sm">
          <div className="flex justify-between gap-4 border-t py-3">
            <dt className="text-muted-foreground">Expenses this month</dt>
            <dd className="font-medium tabular-nums">{count}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t pt-3">
            <dt className="text-muted-foreground">Average per expense</dt>
            <dd className="font-medium tabular-nums">
              {formatMoney(count > 0 ? total / count : 0)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="border-t p-5 sm:p-6 md:border-t-0 md:border-l">
        <h2 className="font-semibold">By category</h2>

        {rows.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            No expenses since {formatDate(from)}.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {rows.map((row) => {
              const percent =
                total > 0 ? Math.round((row.total / total) * 100) : 0;

              return (
                <li key={row.categoryName}>
                  <div className="flex justify-between gap-4 text-sm">
                    <span>
                      {row.categoryName}{" "}
                      <span className="text-muted-foreground">
                        ({row.count})
                      </span>
                    </span>
                    <span className="text-right tabular-nums">
                      {formatMoney(row.total)}
                      <span className="ml-2 inline-block w-10 text-muted-foreground">
                        {percent}%
                      </span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-sm bg-muted">
                    <div
                      className="h-1.5 rounded-sm bg-primary"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
