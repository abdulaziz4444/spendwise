import "server-only";

import { createClient } from "@/lib/supabase/server";

export async function getExpenses({ limit = 50 } = {}) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("expenses")
    .select("id, amount, spent_on, note, category:categories(name)")
    .order("spent_on", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("getExpenses failed:", error);
    return { expenses: [], error: "Could not load expenses." };
  }

  return { expenses: data, error: null };
}