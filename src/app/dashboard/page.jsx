import LogoutButton from "@/components/auth/LogoutButton";
import { requireUser } from "@/lib/auth";
import Link from "next/link";



export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
    const user = await requireUser()
    const name = user.user_metadata.name ?? user.email


  return (
    <main className="max-w-4xl p-8 mx-auto">
      <div className="flex gap-6 items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <LogoutButton />
       <Link href="/" className="border px-3 py-1 rounded-lg text-sm hover:bg-gray-100">Home</Link>
      </div>

      <p className="mt-4 text-gray-600">Welcome,  {name}.</p>
       <p className="mt-2 text-sm text-gray-500">
        Session expires:{" "}
        {new Intl.DateTimeFormat("en-GB", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(user.exp * 1000))}
      </p>
      <p className="mt-2 text-sm text-gray-500">
        Your expenses will appear here soon.
      </p>
    </main>
  );
}
