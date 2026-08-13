import { createClient } from "@/lib/supabase/server";

export default async function Header() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
      </div>

      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">
          {user?.email}
        </p>

        <p className="text-xs text-gray-500">
          Administrador
        </p>
      </div>
    </header>
  );
}