"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "📊",
  },
  {
    name: "Productos",
    href: "/products",
    icon: "📦",
  },
  {
    name: "Ventas",
    href: "/sales",
    icon: "🛒",
  },
  {
    name: "Compras",
    href: "/purchases",
    icon: "🚚",
  },
  {
    name: "Proveedores",
    href: "/suppliers",
    icon: "🏪",
  },
  {
    name: "Categorías",
    href: "/categories",
    icon: "🏷️",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 flex-col border-r bg-white">
      <div className="border-b px-6 py-5">
        <Link href="/dashboard">
          <span className="text-2xl font-bold">Bodego</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          <span>⚙️</span>
          <span>Configuración</span>
        </Link>
      </div>
    </aside>
  );
}