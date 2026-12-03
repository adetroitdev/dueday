"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useStore, type InvoiceRow } from "@/lib/store";
import {
  business,
  customerName,
  daysBetween,
  money,
  shortDate,
} from "@/lib/data";
import { CollectedChart, type MonthTotal } from "@/components/CollectedChart";
import { StatusBadge } from "@/components/StatusBadge";
import { InvoiceDrawer } from "@/components/InvoiceDrawer";

export default function Overview() {
  const { ready, invoices, todayIso } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);

  const stats = useMemo(() => {
    if (!ready) return null;
    const paid = invoices.filter((i) => i.paidOn);
    const last30 = paid.filter((i) => daysBetween(i.paidOn!, todayIso) <= 30);
    const collected30 = last30.reduce((s, i) => s + i.amount, 0);
    const unpaid = invoices.filter(
      (i) => i.status === "Open" || i.status === "Overdue",
    );
    const outstanding = unpaid.reduce((s, i) => s + i.amount, 0);
    const overdue = unpaid.filter((i) => i.status === "Overdue");
    const overdueTotal = overdue.reduce((s, i) => s + i.amount, 0);
    const recentPaid = paid.filter(
      (i) => daysBetween(i.paidOn!, todayIso) <= 90,
    );
    const avgDays = recentPaid.length
      ? Math.round(
          recentPaid.reduce((s, i) => s + daysBetween(i.issued, i.paidOn!), 0) /
            recentPaid.length,
        )
      : 0;

    // Six months of collections, oldest first.
    const months: MonthTotal[] = [];
    const base = new Date(todayIso + "T12:00:00");
    for (let k = 5; k >= 0; k--) {
      const d = new Date(base.getFullYear(), base.getMonth() - k, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const inMonth = paid.filter((i) => i.paidOn!.startsWith(key));
      months.push({
        month: d.toLocaleDateString("en-US", { month: "short" }),
        label:
          d.toLocaleDateString("en-US", { month: "long", year: "numeric" }) +
          (k === 0 ? " (so far)" : ""),
        total: inMonth.reduce((s, i) => s + i.amount, 0),
        count: inMonth.length,
      });
    }

    // Outstanding money by how late it is.
    const buckets = [
      { label: "Not due yet", min: -Infinity, max: 0 },
      { label: "1–15 days late", min: 1, max: 15 },
      { label: "16–30 days late", min: 16, max: 30 },
      { label: "Over 30 days late", min: 31, max: Infinity },
    ].map((b) => {
      const items = unpaid.filter((i) => {
        const late = daysBetween(i.due, todayIso);
        return late >= b.min && late <= b.max;
      });
      return {
        ...b,
        total: items.reduce((s, i) => s + i.amount, 0),
        count: items.length,
      };
    });

    return {
      collected30,
      collected30Count: last30.length,
      outstanding,
      unpaidCount: unpaid.length,
      overdue: overdue.sort((a, b) => a.due.localeCompare(b.due)),
      overdueTotal,
      avgDays,
      months,
      buckets,
    };
  }, [ready, invoices, todayIso]);

  const open = invoices.find((i) => i.id === openId) ?? null;

  if (!stats) {
    return <p className="text-ink-soft">Loading your numbers…</p>;
  }

  const maxBucket = Math.max(...stats.buckets.map((b) => b.total), 1);
  const firstName = business.owner.split(" ")[0];

  return (
    <>
      <h1 className="display text-4xl sm:text-5xl">Morning, {firstName}.</h1>
      <p className="mt-3 text-lg text-ink-soft">
        {stats.overdue.length > 0
          ? `${stats.overdue.length} invoices are past due, totaling ${money.format(stats.overdueTotal)}.`
          : "Nobody is late. Nice."}
      </p>

      {/* Headline numbers: plain figures separated by rules, not cards */}
      <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 bg-card border border-line rounded-xl">
        {[
          ["Collected, last 30 days", money.format(stats.collected30), `${stats.collected30Count} paid invoices`],
          ["Waiting to be paid", money.format(stats.outstanding), `${stats.unpaidCount} open invoices`],
          ["Past due", money.format(stats.overdueTotal), `${stats.overdue.length} invoices`],
          ["Average time to get paid", `${stats.avgDays} days`, "Last 90 days"],
        ].map(([label, value, sub], i) => (
          <div
            key={label}
            className={`p-5 sm:p-6 border-line ${i % 2 === 1 ? "border-l" : ""} ${
              i >= 2 ? "border-t lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="text-sm text-ink-soft">{label}</dt>
            <dd
              className={`mt-2 display text-3xl sm:text-4xl ${
                i === 2 && stats.overdueTotal > 0 ? "text-overdue" : ""
              }`}
            >
              {value}
            </dd>
            <dd className="mt-1 text-sm text-ink-soft">{sub}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid xl:grid-cols-[1.4fr_1fr] gap-8">
        <section className="bg-card border border-line rounded-xl p-6">
          <h2 className="text-lg font-bold">Money collected by month</h2>
          <p className="text-sm text-ink-soft">Last six months, including this one so far</p>
          <div className="mt-4">
            <CollectedChart data={stats.months} />
          </div>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-ballpoint font-medium">
              View as table
            </summary>
            <table className="mt-3 w-full">
              <thead>
                <tr className="text-left text-ink-soft">
                  <th className="font-medium py-1">Month</th>
                  <th className="font-medium py-1 text-right">Invoices</th>
                  <th className="font-medium py-1 text-right">Collected</th>
                </tr>
              </thead>
              <tbody>
                {stats.months.map((m) => (
                  <tr key={m.label} className="border-t border-line">
                    <td className="py-1.5">{m.label}</td>
                    <td className="py-1.5 text-right">{m.count}</td>
                    <td className="py-1.5 text-right">{money.format(m.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </section>

        <section className="bg-card border border-line rounded-xl p-6">
          <h2 className="text-lg font-bold">Unpaid, by how late it is</h2>
          <p className="text-sm text-ink-soft">
            {money.format(stats.outstanding)} across {stats.unpaidCount} invoices
          </p>
          <ul className="mt-6 space-y-5">
            {stats.buckets.map((b) => (
              <li key={b.label}>
                <div className="flex justify-between text-sm">
                  <span>{b.label}</span>
                  <span className="text-ink-soft">
                    {b.count} {b.count === 1 ? "invoice" : "invoices"}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-3">
                  <div
                    className="h-5 rounded-r bg-ballpoint min-w-[2px]"
                    style={{ width: `${(b.total / maxBucket) * 78}%` }}
                    title={`${b.label}: ${money.format(b.total)}`}
                  />
                  <span className="text-sm font-semibold">
                    {money.format(b.total)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-8 bg-card border border-line rounded-xl">
        <div className="p-6 pb-2 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-lg font-bold">Needs a nudge</h2>
          <Link
            href="/dashboard/invoices?status=Overdue"
            className="text-sm font-medium text-ballpoint hover:underline underline-offset-4"
          >
            See all past-due invoices
          </Link>
        </div>
        {stats.overdue.length === 0 ? (
          <p className="px-6 pb-6 text-ink-soft">
            No past-due invoices. When one slips, it shows up here.
          </p>
        ) : (
          <InvoiceList
            rows={stats.overdue.slice(0, 5)}
            todayIso={todayIso}
            onOpen={setOpenId}
          />
        )}
      </section>

      {open && <InvoiceDrawer invoice={open} onClose={() => setOpenId(null)} />}
    </>
  );
}

function InvoiceList({
  rows,
  todayIso,
  onOpen,
}: {
  rows: InvoiceRow[];
  todayIso: string;
  onOpen: (id: string) => void;
}) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((inv) => {
        const late = daysBetween(inv.due, todayIso);
        return (
          <li key={inv.id}>
            <button
              type="button"
              onClick={() => onOpen(inv.id)}
              className="w-full text-left px-6 py-4 grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_9rem_8rem_7rem] gap-x-4 gap-y-1 items-center hover:bg-surface"
            >
              <span>
                <span className="font-semibold">{customerName(inv.customerId)}</span>
                <span className="block text-sm text-ink-soft">
                  {inv.id}, {inv.description.toLowerCase()}
                </span>
              </span>
              <span className="hidden sm:block text-sm text-ink-soft">
                Due {shortDate(inv.due)}
              </span>
              <span className="hidden sm:block">
                <StatusBadge status={inv.status} />
              </span>
              <span className="text-right">
                <span className="font-semibold">{money.format(inv.amount)}</span>
                <span className="block text-sm text-overdue">{late}d late</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
