import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">Bodego Dashboard</h1>

      <div className="mt-6 rounded-xl border p-6">
        <p className="text-sm text-gray-500">Usuario autenticado</p>

        <p className="mt-2 font-medium">
          {user.email}
        </p>

        <p className="mt-4 text-sm text-gray-500">UID</p>

        <p className="mt-1 break-all font-mono text-sm">
          {user.id}
        </p>
      </div>
    </main>
  );
}