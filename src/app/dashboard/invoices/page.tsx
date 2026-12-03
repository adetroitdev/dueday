import type { Metadata } from "next";
import { Suspense } from "react";
import { InvoicesTable } from "./InvoicesTable";

export const metadata: Metadata = { title: "Invoices" };

export default function InvoicesPage() {
  return (
    <>
      <h1 className="display text-4xl sm:text-5xl">Invoices</h1>
      <Suspense fallback={<p className="mt-8 text-ink-soft">Loading invoices…</p>}>
        <InvoicesTable />
      </Suspense>
    </>
  );
}
