import "server-only";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export async function getExpenses({ limit = 50, from } = {}) {
  const supabase = await createClient();

  let query = supabase
    .from("expenses")
    .select(
      "id, amount, spent_on, note, receipt_path, category:categories(name)",
    )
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

export async function getExpenseById(id) {
  if (!z.uuid().safeParse(id).success) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("expenses")
    .select("id, amount, category_id, spent_on, note, receipt_path")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getExpenseById failed:", error);
    return null;
  }

  return data;
}
