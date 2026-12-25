"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { signUpSchema, signInSchema } from "@/lib/validations/auth";
import { FieldError } from "@base-ui/react";

export async function signUp(prevData, formData) {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");

  const result = signUpSchema.safeParse({
    name,
    email,
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      fieldErrors: z.flattenError(result.error).fieldErrors,
      name,
      email,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: result.data.email,
    password: result.data.password,
    options: {
      data: { name: result.data.name },
      emailRedirectTo: `${process.env.SITE_URL}/auth/confirm`,
    },
  });

  if (error) {
    return { error: error.message, name, email };
  }

  if (!data.session) {
    return {
      message:
        "Almost done! Check your email and click the link to confirm your account.",
      name,
      email,
    };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signIn(prevData, formData) {
  const email = String(formData.get("email") ?? "");
  const result = signInSchema.safeParse({
    email,
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      fieldErrors: z.flattenError(result.error).fieldErrors,
      email,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: result.data.email,
    password: result.data.password,
  });

  if (error) {
    return { error: "Invalid email or password.", email };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/login");
}
