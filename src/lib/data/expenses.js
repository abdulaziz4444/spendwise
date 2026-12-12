import "server-only";

import { createClient } from "@/lib/supabase/server";

export async function getExpenses({ limit = 50, from } = {}) {
  const supabase = await createClient();

  let query = supabase
    .from("expenses")
    .select("id, amount, spent_on, note, category:categories(name)")
    .order("spent_on", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  if (from) {
    query = query.gte("spent_on", from);
  }

  const { data, error } = await query;

  if (error) {
    console.error("getExpenses failed:", error);
    return { expenses: [], error: "Could not load expenses." };
  }

  return { expenses: data, error: null };
}