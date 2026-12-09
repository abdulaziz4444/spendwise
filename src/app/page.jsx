import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function HomePage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold">Spendwise</h1>
      <p className="mt-4">
        Supabase connection: {error ? "❌ Error" : "✅ Working"}
      </p>
      <p className="mt-2 text-gray-600">
        Logged in:{""} 
        {data?.claims ? `yes, as ${data.claims.user_metadata.name ?? data.claims.email}` : "No"}
      </p>

    {data?.claims ? (
       <div className="mt-6">
          <Link href="/dashboard" className="underline">
            Go to dashboard
          </Link>
        </div>
    ) : (
      <div className="mt-6 flex gap-4">
          <Link href="/login" className="underline">
            Log in
          </Link>
          <Link href="/sign-up" className="underline">
            Create an account
          </Link>
        </div>
    )}
    </main>
  );
}