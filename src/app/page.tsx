import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("stores")
    .select("id, name")
    .limit(10);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Bodego</h1>

      <pre className="mt-6 rounded-lg bg-gray-100 p-4 text-sm">
        {JSON.stringify({ data, error }, null, 2)}
      </pre>
    </main>
  );
}