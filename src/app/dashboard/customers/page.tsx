"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { customers, money } from "@/lib/data";

export default function CustomersPage() {
  const { ready, invoices } = useStore();

  const rows = useMemo(
    () =>
      customers
        .map((c) => {
          const mine = invoices.filter((i) => i.customerId === c.id && !i.draft);
          const billed = mine.reduce((s, i) => s + i.amount, 0);
          const owed = mine
            .filter((i) => i.status === "Open" || i.status === "Overdue")
            .reduce((s, i) => s + i.amount, 0);
          const late = mine.some((i) => i.status === "Overdue");
          return { ...c, count: mine.length, billed, owed, late };
        })
        .sort((a, b) => b.owed - a.owed || b.billed - a.billed),
    [invoices],
  );

  return (
    <>
      <h1 className="display text-4xl sm:text-5xl">Customers</h1>
      <p className="mt-3 text-lg text-ink-soft">
        Sorted by who owes you the most.
      </p>
      {!ready ? (
        <p className="mt-8 text-ink-soft">Loading customers…</p>
      ) : (
        <div className="mt-8 bg-card border border-line rounded-xl overflow-x-auto">
          <table className="w-full text-sm sm:min-w-[40rem]">
            <thead className="text-ink-soft border-b border-line">
              <tr>
                <th scope="col" className="py-3 px-4 text-left font-medium">Customer</th>
                <th scope="col" className="hidden sm:table-cell py-3 px-4 text-left font-medium">Contact</th>
                <th scope="col" className="hidden sm:table-cell py-3 px-4 text-right font-medium">Invoices</th>
                <th scope="col" className="hidden md:table-cell py-3 px-4 text-right font-medium">Billed, 6 months</th>
                <th scope="col" className="py-3 px-4 text-right font-medium">Owes you</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 px-4 font-semibold">{c.name}</td>
                  <td className="hidden sm:table-cell py-3 px-4">
                    {c.contact}
                    <span className="block text-ink-soft">{c.email}</span>
                  </td>
                  <td className="hidden sm:table-cell py-3 px-4 text-right">{c.count}</td>
                  <td className="hidden md:table-cell py-3 px-4 text-right">{money.format(c.billed)}</td>
                  <td className="py-3 px-4 text-right font-semibold">
                    {c.owed > 0 ? money.format(c.owed) : <span className="text-ink-soft font-normal">Nothing</span>}
                    {c.late && <span className="block text-overdue font-normal">Has past-due invoices</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
