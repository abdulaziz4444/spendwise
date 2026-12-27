import Link from "next/link";

export default function ExpenseNotFound() {
  return (
    <main className="mx-auto w-full max-w-lg px-5 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Expense not found</h1>
      <p className="mt-2 text-muted-foreground">
        This expense doesn&apos;t exist or was deleted.
      </p>
      <Link href="/expenses" className="mt-6 inline-block font-semibold text-primary underline underline-offset-4">
        Back to expenses
      </Link>
    </main>
  );
}