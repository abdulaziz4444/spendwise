"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function attachReceipt(expenseId) {
  const user = await requireUser();

  const parsedId = z.uuid().safeParse(expenseId);
  if (!parsedId.success) {
    return { error: "Invalid expense." };
  }

  const path = `${user.sub}/${parsedId.data}`;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("expenses")
    .update({ receipt_path: path })
    .eq("id", parsedId.data)
    .select("id");

  if (error) {
    console.error("attachReceipt failed:", error);
    return { error: "Could not save the receipt. Please try again." };
  }

  if (data.length === 0) {
    return { error: "Expense not found." };
  }

  revalidatePath("/expenses");
  return { error: null };
}

export async function removeReceipt(expenseId) {
  const user = await requireUser();

  const parsedId = z.uuid().safeParse(expenseId);
  if (!parsedId.success) {
    return { error: "Invalid expense." };
  }

  const path = `${user.sub}/${parsedId.data}`;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("expenses")
    .update({ receipt_path: null })
    .eq("id", parsedId.data)
    .select("id");

  if (error) {
    console.error("removeReceipt failed:", error);
    return { error: "Could not remove the receipt. Please try again." };
  }

  if (data.length === 0) {
    return { error: "Expense not found." };
  }

  const { error: storageError } = await supabase.storage
    .from("receipts")
    .remove([path]);

  if (storageError) {
    console.error("removeReceipt storage cleanup failed:", storageError);
  }

  revalidatePath("/expenses");
  revalidatePath(`/expenses/${parsedId.data}/edit`);
  return { error: null };
}
