import { requireUser } from "@/lib/auth";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Settings</h1>
      <p className="mt-4 text-gray-600">Email: {user.email}</p>
    </main>
  );
}