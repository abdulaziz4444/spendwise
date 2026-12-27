import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import AuthShell from "@/components/layout/AuthShell";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Log in",
};

export default async function LoginPage({ searchParams }) {
  const { error: loginError } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) redirect("/dashboard");

  return (
    <AuthShell
      footer={new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(
        new Date(),
      )}
    >
      <div className="space-y-8">
        {loginError === "confirm" && (
          <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            We couldn&apos;t finish signing you in from that link. If you opened
            it in a different browser or device, your email may still be
            confirmed: try logging in below.
          </p>
        )}
        <LoginForm />
      </div>
    </AuthShell>
  );
}
