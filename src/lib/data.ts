export type Status = "Paid" | "Open" | "Overdue" | "Draft";

export type Customer = {
  id: string;
  name: string;
  contact: string;
  email: string;
};

export type Invoice = {
  id: string;
  customerId: string;
  description: string;
  issued: string; // ISO date
  due: string; // ISO date
  paidOn: string | null;
  amount: number;
  draft: boolean;
};

export const business = {
  name: "Brooks Lawn & Snow",
  owner: "Dana Brooks",
};

export const customers: Customer[] = [
  { id: "c1", name: "Harper Dental Group", contact: "Lena Harper", email: "lena@harperdental.example" },
  { id: "c2", name: "Oakview HOA", contact: "Marcus Bell", email: "board@oakview.example" },
  { id: "c3", name: "Grace Fellowship", contact: "Ruth Okafor", email: "office@gracefellowship.example" },
  { id: "c4", name: "Maple Street Bakery", contact: "Tom Reyes", email: "tom@maplebakery.example" },
  { id: "c5", name: "J. Whitfield", contact: "Janet Whitfield", email: "janet.w@example.com" },
  { id: "c6", name: "Riverside Apartments", contact: "Priya Shah", email: "manager@riverside.example" },
  { id: "c7", name: "Lakeshore Auto", contact: "Andre Collins", email: "andre@lakeshoreauto.example" },
  { id: "c8", name: "D. Kowalski", contact: "Dan Kowalski", email: "dkowalski@example.com" },
  { id: "c9", name: "Northend Library", contact: "Sofia Marin", email: "facilities@northendlib.example" },
  { id: "c10", name: "Parkside Barbers", contact: "Chris Lyle", email: "chris@parksidebarbers.example" },
  { id: "c11", name: "M. & K. Thompson", contact: "Monica Thompson", email: "monica.t@example.com" },
  { id: "c12", name: "Elm Court Condos", contact: "Grace Kim", email: "elmcourt@example.com" },
];

// [job, low price, high price, months it's offered (1–12)]
const jobs: [string, number, number, number[]][] = [
  ["Weekly mowing", 140, 420, [5, 6, 7, 8, 9, 10]],
  ["Spring cleanup", 280, 650, [3, 4, 5]],
  ["Mulch install", 360, 980, [4, 5, 6, 7]],
  ["Snow plowing (season)", 900, 2400, [11, 12, 1, 2]],
  ["Salt and walkway clearing", 120, 380, [12, 1, 2, 3]],
  ["Hedge trimming", 160, 420, [5, 6, 7, 8, 9]],
  ["Fall leaf removal", 240, 720, [10, 11]],
  ["Aeration and overseeding", 220, 560, [4, 5, 9, 10]],
];

/** Small seeded PRNG so the demo data is identical on every load. */
function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** Local calendar date as YYYY-MM-DD (avoids UTC shifting the day). */
export function iso(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/**
 * Builds about six months of invoices relative to `today`, so the demo
 * always looks current.
 */
export function buildInvoices(today: Date): Invoice[] {
  const rand = mulberry32(1987);
  const list: Invoice[] = [];
  const count = 58;
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(((count - i) / count) * 178 + rand() * 4);
    const issued = addDays(today, -daysAgo);
    const terms = rand() < 0.6 ? 14 : 30;
    const due = addDays(issued, terms);
    const month = issued.getMonth() + 1;
    const inSeason = jobs.filter((j) => j[3].includes(month));
    const [description, lo, hi] = inSeason[Math.floor(rand() * inSeason.length)];
    const amount = Math.round((lo + rand() * (hi - lo)) / 5) * 5;
    const customer = customers[Math.floor(rand() * customers.length)];

    let paidOn: string | null = null;
    const dueInPast = due < today;
    const r = rand();
    if (daysAgo > 45) {
      // Older invoices are almost all paid, some late.
      if (r < 0.93) paidOn = iso(addDays(issued, Math.floor(3 + rand() * (terms + 12))));
    } else if (dueInPast) {
      if (r < 0.62) paidOn = iso(addDays(issued, Math.floor(2 + rand() * terms)));
    } else if (r < 0.35) {
      paidOn = iso(addDays(issued, Math.floor(1 + rand() * 6)));
    }
    if (paidOn && paidOn > iso(today)) paidOn = iso(today);

    list.push({
      id: `INV-${1040 + i}`,
      customerId: customer.id,
      description,
      issued: iso(issued),
      due: iso(due),
      paidOn,
      amount,
      draft: false,
    });
  }
  // Two drafts not yet sent.
  list.push(
    {
      id: `INV-${1040 + count}`,
      customerId: "c6",
      description: "Snow plowing (season)",
      issued: iso(today),
      due: iso(addDays(today, 30)),
      paidOn: null,
      amount: 2150,
      draft: true,
    },
    {
      id: `INV-${1041 + count}`,
      customerId: "c4",
      description: "Salt and walkway clearing",
      issued: iso(today),
      due: iso(addDays(today, 14)),
      paidOn: null,
      amount: 240,
      draft: true,
    },
  );
  return list.reverse();
}

export function statusOf(inv: Invoice, todayIso: string): Status {
  if (inv.draft) return "Draft";
  if (inv.paidOn) return "Paid";
  return inv.due < todayIso ? "Overdue" : "Open";
}

export function daysBetween(aIso: string, bIso: string) {
  return Math.round(
    (new Date(bIso).getTime() - new Date(aIso).getTime()) / 86_400_000,
  );
}

export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const moneyCents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function shortDate(isoDate: string) {
  return new Date(isoDate + "T12:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function customerName(id: string) {
  return customers.find((c) => c.id === id)?.name ?? "Unknown customer";
}
