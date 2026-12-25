import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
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
    <main className="flex flex-col min-h-screen items-center justify-center gap-4 p-8">
      <p className="text-sm text-gray-500">
        {new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(
          new Date(),
        )}
      </p>
      <div className="w-full max-w-sm space-y-4">
        {loginError === "confirm" && (
          <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
            We couldn&apos;t finish signing you in from that link. If you opened
            it in a different browser or device, your email may still be
            confirmed: try logging in below.
          </p>
        )}
        <LoginForm />
      </div>
    </main>
  );
}
