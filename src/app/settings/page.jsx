import { requireUser } from "@/lib/auth";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <dl className="mt-8 grid gap-1 border-y py-4 sm:grid-cols-[12rem_1fr]">
        <dt className="text-muted-foreground">Email</dt>
        <dd className="font-medium break-all">{user.email}</dd>
      </dl>
    </main>
  );
}