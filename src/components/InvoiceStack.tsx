"use client";

import { useState } from "react";

const lines = [
  ["Weekly mowing, 4 visits", 220],
  ["Hedge trimming", 160],
  ["Leaf removal and haul-away", 315],
] as const;

/**
 * Hero demo: a carbonless invoice pad (white, canary and pink copies).
 * Pressing the button stamps the top copy PAID.
 */
export function InvoiceStack() {
  const [paid, setPaid] = useState(false);
  const total = lines.reduce((s, [, n]) => s + n, 0);

  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
      <div
        className="absolute inset-0 bg-carbon translate-x-6 translate-y-7 rotate-[3deg] rounded-sm"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-canary translate-x-3 translate-y-3.5 rotate-[1.5deg] rounded-sm"
        aria-hidden
      />
      <div className="relative bg-card rounded-sm shadow-[0_1px_0_#dfe3ea,0_18px_40px_-20px_rgba(22,33,62,0.45)] p-7 sm:p-9">
        <div className="flex justify-between items-start gap-4">
          <div>
            <p className="font-bold">Brooks Lawn &amp; Snow</p>
            <p className="text-sm text-ink-soft">Invoice INV-1092</p>
          </div>
          <p className="text-sm text-ink-soft text-right">
            Due in 14 days
            <br />
            to Harper Dental Group
          </p>
        </div>

        <table className="w-full mt-8 text-sm">
          <caption className="sr-only">Invoice line items</caption>
          <tbody>
            {lines.map(([label, amount]) => (
              <tr key={label} className="border-b border-line">
                <td className="py-2.5 pr-4">{label}</td>
                <td className="py-2.5 text-right">${amount}.00</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="pt-4 text-left font-bold text-base">
                Total
              </th>
              <td className="pt-4 text-right font-bold text-base">
                ${total}.00
              </td>
            </tr>
          </tfoot>
        </table>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-sm text-ink-soft" aria-live="polite">
            {paid ? "Paid by card just now" : "Reminder scheduled for day 12"}
          </p>
          <button
            type="button"
            onClick={() => setPaid((p) => !p)}
            className="h-10 px-4 rounded-md bg-ballpoint text-white text-sm font-semibold hover:bg-ballpoint-dark"
          >
            {paid ? "Undo" : "Mark as paid"}
          </button>
        </div>

        {paid && (
          <div
            className="stamp-in pointer-events-none absolute top-[38%] left-1/2 -ml-24 w-48 text-center border-[5px] border-paid text-paid rounded-lg py-1.5 text-4xl font-black tracking-wide opacity-90 mix-blend-multiply"
            aria-hidden
          >
            PAID
          </div>
        )}
      </div>
    </div>
  );
}
