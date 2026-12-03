"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { customerName, money, shortDate, type Status } from "@/lib/data";
import { StatusBadge } from "@/components/StatusBadge";
import { InvoiceDrawer } from "@/components/InvoiceDrawer";

const tabs: ("All" | Status)[] = ["All", "Open", "Overdue", "Paid", "Draft"];
type SortKey = "issued" | "due" | "amount" | "customer";

export function InvoicesTable() {
  const { ready, invoices } = useStore();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initial = params.get("status");
  const tab = (tabs as string[]).includes(initial ?? "")
    ? (initial as (typeof tabs)[number])
    : "All";

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({
    key: "issued",
    dir: -1,
  });
  const [openId, setOpenId] = useState<string | null>(null);

  function setTab(t: (typeof tabs)[number]) {
    const next = new URLSearchParams(params);
    if (t === "All") next.delete("status");
    else next.set("status", t);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: invoices.length };
    for (const i of invoices) c[i.status] = (c[i.status] ?? 0) + 1;
    return c;
  }, [invoices]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return invoices
      .filter((i) => tab === "All" || i.status === tab)
      .filter(
        (i) =>
          !q ||
          i.id.toLowerCase().includes(q) ||
          customerName(i.customerId).toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        let cmp = 0;
        if (sort.key === "amount") cmp = a.amount - b.amount;
        else if (sort.key === "customer")
          cmp = customerName(a.customerId).localeCompare(customerName(b.customerId));
        else cmp = a[sort.key].localeCompare(b[sort.key]);
        return cmp * sort.dir;
      });
  }, [invoices, tab, query, sort]);

  const total = rows.reduce((s, i) => s + i.amount, 0);
  const open = invoices.find((i) => i.id === openId) ?? null;

  function header(key: SortKey, label: string, align = "text-left") {
    const active = sort.key === key;
    return (
      <th
        scope="col"
        aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
        className={`py-3 px-4 font-medium ${align}`}
      >
        <button
          type="button"
          onClick={() =>
            setSort((s) => ({
              key,
              dir: s.key === key ? ((s.dir * -1) as 1 | -1) : key === "customer" ? 1 : -1,
            }))
          }
          className="inline-flex items-center gap-1 hover:text-ink"
        >
          {label}
          {active &&
            (sort.dir === 1 ? (
              <ArrowUp className="size-3.5" aria-hidden />
            ) : (
              <ArrowDown className="size-3.5" aria-hidden />
            ))}
        </button>
      </th>
    );
  }

  if (!ready) return <p className="mt-8 text-ink-soft">Loading invoices…</p>;

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1 bg-card border border-line rounded-lg p-1 overflow-x-auto" role="group" aria-label="Filter by status">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className="h-9 px-3 rounded-md text-sm font-medium whitespace-nowrap text-ink-soft hover:text-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {t} <span className="opacity-70">{counts[t] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="relative">
          <span className="sr-only">Search invoices</span>
          <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by customer or number"
            className="h-11 w-72 max-w-full pl-9 pr-3 rounded-lg border border-line bg-card placeholder:text-ink-soft/70"
          />
        </label>
      </div>

      <div className="mt-5 bg-card border border-line rounded-xl overflow-x-auto">
        <table className="w-full text-sm min-w-[44rem]">
          <caption className="sr-only">
            Invoices, sorted by {sort.key} {sort.dir === 1 ? "ascending" : "descending"}
          </caption>
          <thead className="text-ink-soft border-b border-line">
            <tr>
              <th scope="col" className="py-3 px-4 text-left font-medium">Invoice</th>
              {header("customer", "Customer")}
              {header("issued", "Issued")}
              {header("due", "Due")}
              <th scope="col" className="py-3 px-4 text-left font-medium">Status</th>
              {header("amount", "Amount", "text-right")}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((inv) => (
              <tr key={inv.id} className="hover:bg-surface">
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => setOpenId(inv.id)}
                    className="font-semibold text-ballpoint hover:underline underline-offset-4"
                  >
                    {inv.id}
                  </button>
                </td>
                <td className="py-3 px-4">
                  {customerName(inv.customerId)}
                  <span className="block text-ink-soft">{inv.description}</span>
                </td>
                <td className="py-3 px-4 whitespace-nowrap">{shortDate(inv.issued)}</td>
                <td className="py-3 px-4 whitespace-nowrap">{shortDate(inv.due)}</td>
                <td className="py-3 px-4"><StatusBadge status={inv.status} /></td>
                <td className="py-3 px-4 text-right font-semibold">{money.format(inv.amount)}</td>
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot className="border-t border-line">
              <tr>
                <td colSpan={5} className="py-3 px-4 text-ink-soft">
                  {rows.length} {rows.length === 1 ? "invoice" : "invoices"}
                </td>
                <td className="py-3 px-4 text-right font-bold">{money.format(total)}</td>
              </tr>
            </tfoot>
          )}
        </table>
        {rows.length === 0 && (
          <div className="p-10 text-center">
            <p className="font-semibold">No invoices match.</p>
            <p className="text-ink-soft mt-1">
              Try a different search, or switch to All.
            </p>
          </div>
        )}
      </div>

      {open && <InvoiceDrawer invoice={open} onClose={() => setOpenId(null)} />}
    </>
  );
}
