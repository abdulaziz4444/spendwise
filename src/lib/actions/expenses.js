"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { expenseSchema } from "@/lib/validations/expense";

function readExpenseForm(formData) {
  const values = {
    amount: String(formData.get("amount") ?? ""),
    categoryId: String(formData.get("categoryId") ?? ""),
    spentOn: String(formData.get("spentOn") ?? ""),
    note: String(formData.get("note") ?? ""),
  };

  const result = expenseSchema.safeParse(values);

  if (!result.success) {
    return {
      values,
      fieldErrors: z.flattenError(result.error).fieldErrors,
      row: null,
    };
  }

  return {
    values,
    fieldErrors: null,
    row: {
      amount: result.data.amount,
      category_id: result.data.categoryId || null,
      spent_on: result.data.spentOn,
      note: result.data.note || null,
    },
  };
}

export async function createExpense(prevState, formData) {
  await requireUser();

  const { values, fieldErrors, row } = readExpenseForm(formData);

  if (fieldErrors) {
    return { fieldErrors, values };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("expenses").insert(row);
  if (error) {
    console.error("createExpense failed:", error);

    if (error.code === "42501" || error.code === "23503") {
      return { error: "That category is no longer available.", values };
    }

    return { error: "Could not save the expense. Please try again.", values };
  }

  revalidatePath("/dashboard");
  redirect("/dashboard?saved=1");
}


export async function deleteExpense(expenseId, prevState, formData) {
  await requireUser();

  const parsedId = z.uuid().safeParse(expenseId);

  if (!parsedId.success) {
    return { error: "Invalid expense." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("expenses")
    .delete()
    .eq("id", parsedId.data)
    .select("id, receipt_path");

  if (error) {
    console.error("deleteExpense failed:", error);
    return { error: "Could not delete. Please try again." };
  }

   if (data.length === 0) {
    return { error: "Expense not found." };
  }

  const receiptPath = data[0].receipt_path;
  if (receiptPath) {
    const { error: storageError } = await supabase.storage
      .from("receipts")
      .remove([receiptPath]);

    if (storageError) {
      console.error("Receipt cleanup failed:", storageError);
    }
  }

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
  return { error: null };
}


export async function updateExpense(expenseId, prevState, formData) {
  await requireUser();

  const parsedId = z.uuid().safeParse(expenseId);
  if (!parsedId.success) {
    return { error: "Invalid expense." };
  }

  const { values, fieldErrors, row } = readExpenseForm(formData);

  if (fieldErrors) {
    return { fieldErrors, values };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("expenses")
    .update(row)
    .eq("id", parsedId.data)
    .select("id");

  if (error) {
    console.error("updateExpense failed:", error);

    if (error.code === "42501" || error.code === "23503") {
      return { error: "That category is no longer available.", values };
    }

    return { error: "Could not save changes. Please try again.", values };
  }

  if (data.length === 0) {
    return { error: "Expense not found.", values };
  }

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
  redirect("/expenses");
}