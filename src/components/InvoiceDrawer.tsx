"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useStore, type InvoiceRow } from "@/lib/store";
import {
  customers,
  daysBetween,
  moneyCents,
  shortDate,
} from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

export function InvoiceDrawer({
  invoice,
  onClose,
}: {
  invoice: InvoiceRow;
  onClose: () => void;
}) {
  const { markPaid, sendDraft, showToast, todayIso } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  const customer = customers.find((c) => c.id === invoice.customerId);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  const late =
    invoice.status === "Overdue" ? daysBetween(invoice.due, todayIso) : 0;

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        aria-label="Close invoice"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-ink/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="drawer-in absolute right-0 top-0 h-full w-full max-w-md bg-card shadow-2xl flex flex-col"
      >
        <div className="flex items-start justify-between p-6 border-b border-line">
          <div>
            <h2 id="drawer-title" className="text-xl font-bold">
              {invoice.id}
            </h2>
            <p className="text-ink-soft">{customer?.name}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="size-10 grid place-items-center rounded-md hover:bg-surface"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between">
            <StatusBadge status={invoice.status} />
            <p className="display text-4xl">{moneyCents.format(invoice.amount)}</p>
          </div>
          {late > 0 && (
            <p className="mt-4 text-overdue font-medium">
              {late} {late === 1 ? "day" : "days"} past due.
            </p>
          )}
          <dl className="mt-8 grid grid-cols-2 gap-y-5 gap-x-6">
            <div>
              <dt className="text-sm text-ink-soft">Work</dt>
              <dd className="font-medium">{invoice.description}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">Contact</dt>
              <dd className="font-medium">{customer?.contact}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">Issued</dt>
              <dd className="font-medium">{shortDate(invoice.issued)}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">Due</dt>
              <dd className="font-medium">{shortDate(invoice.due)}</dd>
            </div>
            {invoice.paidOn && (
              <div>
                <dt className="text-sm text-ink-soft">Paid</dt>
                <dd className="font-medium">{shortDate(invoice.paidOn)}</dd>
              </div>
            )}
            <div className="col-span-2">
              <dt className="text-sm text-ink-soft">Email</dt>
              <dd className="font-medium break-all">{customer?.email}</dd>
            </div>
          </dl>
        </div>

        <div className="p-6 border-t border-line flex flex-wrap gap-3">
          {invoice.status === "Draft" && (
            <button
              type="button"
              onClick={() => sendDraft(invoice.id)}
              className="h-11 px-5 rounded-md bg-ballpoint text-white font-semibold hover:bg-ballpoint-dark"
            >
              Send invoice
            </button>
          )}
          {(invoice.status === "Open" || invoice.status === "Overdue") && (
            <>
              <button
                type="button"
                onClick={() => markPaid(invoice.id)}
                className="h-11 px-5 rounded-md bg-ballpoint text-white font-semibold hover:bg-ballpoint-dark"
              >
                Mark as paid
              </button>
              <button
                type="button"
                onClick={() => showToast(`Reminder sent to ${customer?.contact}`)}
                className="h-11 px-5 rounded-md border border-ink/25 font-semibold hover:border-ink"
              >
                Send reminder
              </button>
            </>
          )}
          {invoice.status === "Paid" && (
            <p className="text-ink-soft">This invoice is settled. Nothing to do.</p>
          )}
        </div>
      </div>
    </div>
  );
}
