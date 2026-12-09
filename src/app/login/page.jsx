import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Log in",
};

export default async function LoginPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) redirect("/dashboard");

  return (
    <main className="flex flex-col min-h-screen items-center justify-center gap-4 p-8">
      <p className="text-sm text-gray-500">
        {new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(new Date())}
      </p>
      <LoginForm />
    </main>
  );
}