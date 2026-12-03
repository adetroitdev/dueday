"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, FileText, Users } from "lucide-react";
import { business } from "@/lib/data";

const items = [
  { href: "/dashboard", label: "Overview", Icon: LayoutGrid },
  { href: "/dashboard/invoices", label: "Invoices", Icon: FileText },
  { href: "/dashboard/customers", label: "Customers", Icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="bg-ink text-white lg:min-h-screen lg:sticky lg:top-0 lg:h-screen flex flex-wrap lg:flex-nowrap lg:flex-col">
      <div className="px-5 lg:px-6 h-16 lg:h-20 flex items-center shrink-0">
        <Link href="/" className="display text-2xl">
          dueday
        </Link>
      </div>
      <nav className="w-full lg:w-auto pb-2 lg:pb-0 flex lg:flex-col gap-1 px-2 lg:px-3 items-center lg:items-stretch overflow-x-auto">
        {items.map(({ href, label, Icon }) => {
          const active =
            href === "/dashboard" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className="flex items-center gap-3 h-10 px-3 rounded-md text-sm font-medium text-white/75 hover:text-white hover:bg-white/10 aria-[current=page]:bg-white aria-[current=page]:text-ink"
            >
              <Icon className="size-4 hidden sm:block" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden lg:block mt-auto p-6 text-sm">
        <p className="font-semibold">{business.name}</p>
        <p className="text-white/60">{business.owner}</p>
        <p className="mt-4 text-white/50 text-xs leading-relaxed">
          Demo account. Data is made up and resets when you reload.
        </p>
      </div>
    </aside>
  );
}
