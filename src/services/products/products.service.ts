import { createClient } from "@/lib/supabase/server";

export async function getProducts() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(
      `
      id,
      name,
      barcode,
      unit,
      purchase_price,
      sale_price,
      stock,
      minimum_stock,
      is_active,
      category:categories (
        id,
        name
      )
    `
    )
    .order("name");

  if (error) {
    throw new Error(`Error obteniendo productos: ${error.message}`);
  }

  return (data ?? []).map((product) => ({
    ...product,
    category: Array.isArray(product.category)
      ? product.category[0] ?? null
      : product.category,
  }));
}