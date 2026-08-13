import { getProducts } from "@/services/products/products.service";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Productos
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          Administra los productos de tu bodega.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">
                Producto
              </th>

              <th className="px-6 py-4 font-semibold text-gray-700">
                Categoría
              </th>

              <th className="px-6 py-4 font-semibold text-gray-700">
                Precio
              </th>

              <th className="px-6 py-4 font-semibold text-gray-700">
                Stock
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">
                    {product.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {product.barcode}
                  </p>
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {product.category?.name ?? "Sin categoría"}
                </td>

                <td className="px-6 py-4 font-medium text-gray-900">
                  S/ {Number(product.sale_price).toFixed(2)}
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {product.stock} {product.unit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}