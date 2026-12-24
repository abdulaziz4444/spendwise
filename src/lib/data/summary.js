import "server-only";

import { createClient } from "@/lib/supabase/server";

function getCurrentMonthRange() {
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Karachi",
  });
  const [year, month] = today.split("-").map(Number);

  const from = `${today.slice(0, 8)}01`;
  const to = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);

  return { from, to };
}

export async function getMonthSummary() {
  const { from, to } = getCurrentMonthRange();
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("expense_totals_by_category", {
    p_from: from,
    p_to: to,
  });

  if (error) {
    console.error("getMonthSummary failed:", error);
    return { rows: [], total: 0, count: 0, from, error: "Could not load totals." };
  }

  const rows = data.map((row) => ({
    categoryName: row.category_name,
    total: Number(row.total),
    count: Number(row.expense_count),
  }));

  const total = rows.reduce((sum, row) => sum + row.total, 0);
  const count = rows.reduce((sum, row) => sum + row.count, 0);

  return { rows, total, count, from, error: null };
}