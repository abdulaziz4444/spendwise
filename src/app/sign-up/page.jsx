import SignUpForm from "@/components/auth/SignUpForm";
import AuthShell from "@/components/layout/AuthShell";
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
    <AuthShell>
      <SignUpForm />
    </AuthShell>
  );
}
