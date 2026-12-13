import Link from "next/link";

export default function ExpenseNotFound() {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="text-2xl font-bold">Expense not found</h1>
      <p className="mt-2 text-gray-600">
        This expense doesn&apos;t exist or was deleted.
      </p>
      <Link href="/expenses" className="mt-6 inline-block underline">
        Back to expenses
      </Link>
    </main>
  );
}