import LogoutButton from "@/components/auth/LogoutButton";
import { requireUser } from "@/lib/auth";



export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
    const user = await requireUser()
    const name = user.user_metadata.name ?? user.email


  return (
    <main className="mx-auto max-w-3xl p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <LogoutButton />
      </div>

      <p className="mt-4 text-gray-600">Welcome,  {name}.</p>
      <p className="mt-2 text-sm text-gray-500">
        Your expenses will appear here soon.
      </p>
    </main>
  );
}
