import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Record an expense",
    text: "Amount, category, date and a short note.",
  },
  {
    title: "See the month",
    text: "Your total, your average, and how much went to each category.",
  },
  {
    title: "Keep the receipt",
    text: "Attach a photo to any expense and open it again when you need it.",
  },
];

export default async function HomePage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
          <Logo />
          {data?.claims ? (
            <Link href="/dashboard" className={buttonVariants()}>
              Go to dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Log in
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 sm:px-8 sm:py-24">
        <h1 className="max-w-2xl text-4xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-6xl">
          Know where your money went this month.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-muted-foreground">
          Spendwise is a simple place to write down what you spend and see what
          it adds up to.
        </p>

        {!data?.claims && (
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/sign-up"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Create an account
            </Link>
          </div>
        )}

        <dl className="mt-16 border-t sm:mt-24">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-1 border-b py-5 sm:grid-cols-[16rem_1fr]"
            >
              <dt className="font-semibold">{feature.title}</dt>
              <dd className="text-muted-foreground">{feature.text}</dd>
            </div>
          ))}
        </dl>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-6 text-sm text-muted-foreground sm:px-8">
        <p>
          Logged in:{" "}
          {data?.claims
            ? `yes, as ${data.claims.user_metadata.name ?? data.claims.email}`
            : "No"}
        </p>
        <p>Supabase connection: {error ? "Error" : "Working"}</p>
      </footer>
    </>
  );
}
