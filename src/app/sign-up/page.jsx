import SignUpForm from "@/components/auth/SignUpForm";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Sign up",
};

export default async function SignUpPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <SignUpForm />
    </main>
  );
}
