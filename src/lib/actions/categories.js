"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function deleteCategory(categoryId, prevState, formData) {
  await requireUser();

  const parsedId = z.uuid().safeParse(categoryId);
  if (!parsedId.success) {
    return { error: "Invalid category." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .delete()
    .eq("id", parsedId.data)
    .select("id");

  if (error) {
    console.error("deleteCategory failed:", error);
    return { error: "Could not delete. Please try again." };
  }

  if (data.length === 0) {
    return { error: "Category not found." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/expenses");
  return { error: null };
}