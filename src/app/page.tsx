import Link from "next/link";
import {
  BellRing,
  CreditCard,
  FileText,
  Smartphone,
  Users,
  WalletCards,
  Check,
} from "lucide-react";
import { InvoiceStack } from "@/components/InvoiceStack";

const features = [
  {
    icon: Smartphone,
    title: "Invoice from the driveway",
    body: "Build an invoice on your phone before you pack up the truck. Saved line items mean most invoices take under a minute.",
  },
  {
    icon: BellRing,
    title: "Reminders that sound like you",
    body: "Dueday follows up two days before the due date and again if it slips. You write the message once.",
  },
  {
    icon: CreditCard,
    title: "Card, bank or check",
    body: "Customers pay from a link in the email. Record a check or cash payment with one tap.",
  },
  {
    icon: WalletCards,
    title: "See who owes you",
    body: "One screen shows what's been paid this month, what's due and who's late, so Friday payroll isn't a guess.",
  },
  {
    icon: Users,
    title: "Customer history in one place",
    body: "Every invoice, payment and note for a customer, ready when they call about last spring's cleanup.",
  },
  {
    icon: FileText,
    title: "Tax time without the shoebox",
    body: "Export a year of invoices and payments as a spreadsheet your accountant can open.",
  },
];

const plans = [
  {
    name: "Solo",
    price: "$0",
    period: "for up to 10 invoices a month",
    points: [
      "Unlimited customers",
      "Card and bank payments",
      "Automatic reminders",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Crew",
    price: "$19",
    period: "per month, unlimited invoices",
    points: [
      "Everything in Solo",
      "Up to 5 team members",
      "Recurring invoices for weekly clients",
      "Year-end export for your accountant",
    ],
    cta: "Try Crew free for 30 days",
    featured: true,
  },
];

const faqs = [
  [
    "What does it cost to take card payments?",
    "Card payments cost 2.9% plus 30¢, and bank transfers cost 1% (capped at $10). You can choose to pass the fee on to the customer.",
  ],
  [
    "Can my customers pay without making an account?",
    "Yes. They open the link in the email, see the invoice and pay. No password, no app.",
  ],
  [
    "I already have invoices in a spreadsheet. Can I bring them over?",
    "Import a CSV of customers and open invoices during setup. Dueday matches the columns for you.",
  ],
  [
    "What happens if I cancel?",
    "You keep read-only access to every invoice and can export everything at any time.",
  ],
];

export default function Landing() {
  return (
    <>
      <header className="mx-auto max-w-6xl w-full px-5 sm:px-8 h-18 flex items-center justify-between">
        <Link href="/" className="display text-2xl">
          dueday
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <a href="#features" className="hidden sm:inline hover:text-ballpoint">
            Features
          </a>
          <a href="#pricing" className="hidden sm:inline hover:text-ballpoint">
            Pricing
          </a>
          <Link
            href="/dashboard"
            className="h-10 px-4 rounded-md border border-ink/20 bg-card grid place-items-center hover:border-ink"
          >
            Open the demo
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-24 sm:pt-16 grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center overflow-x-clip">
          <div>
            <h1 className="display text-[clamp(2.75rem,6.4vw,5rem)]">
              Finish the job. Get paid by Friday.
            </h1>
            <p className="mt-6 text-lg text-ink-soft max-w-[32rem]">
              Dueday is invoicing for landscapers, plumbers, cleaners and
              anyone who works with their hands. Send the invoice from the job,
              and let the reminders do the chasing.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="h-12 px-6 rounded-md bg-ballpoint text-white font-semibold grid place-items-center hover:bg-ballpoint-dark"
              >
                Try the live demo
              </Link>
              <a
                href="#pricing"
                className="h-12 px-6 rounded-md font-semibold grid place-items-center hover:bg-line/60"
              >
                See pricing
              </a>
            </div>
            <p className="mt-6 text-sm text-ink-soft">
              Free for up to 10 invoices a month. No card needed.
            </p>
          </div>
          <InvoiceStack />
        </section>

        <section className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
            <h2 className="display text-4xl sm:text-5xl max-w-xl">
              From finished job to money in the bank
            </h2>
            <ol className="mt-14 grid md:grid-cols-3 gap-10 md:gap-0">
              {[
                ["Send", "Pick the customer, tap your saved line items and send. They get a clean invoice with a Pay button."],
                ["Remind", "If it isn't paid, Dueday sends a polite nudge two days before it's due, and a firmer one after."],
                ["Get paid", "Card and bank payments land in your account in two business days. The invoice marks itself paid."],
              ].map(([title, body], i) => (
                <li
                  key={title}
                  className="md:px-8 md:first:pl-0 md:border-l md:first:border-l-0 border-white/20"
                >
                  <span className="grid place-items-center size-10 rounded-full bg-canary text-ink font-bold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-white/75">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="features"
          className="mx-auto max-w-6xl px-5 sm:px-8 py-24 scroll-mt-8"
        >
          <h2 className="display text-4xl sm:text-5xl max-w-2xl">
            Built for the truck, not the office
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 gap-x-14 gap-y-12">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <Icon className="size-7 text-ballpoint mt-0.5" aria-hidden />
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1.5 text-ink-soft max-w-md">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="pricing"
          className="mx-auto max-w-6xl px-5 sm:px-8 pb-24 scroll-mt-8"
        >
          <h2 className="display text-4xl sm:text-5xl">Simple pricing</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Start free. Upgrade when the work picks up.
          </p>
          <div className="mt-12 grid md:grid-cols-2 border border-line rounded-xl overflow-hidden bg-card">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`p-8 sm:p-10 ${
                  plan.featured ? "bg-canary/45 md:border-l border-line" : ""
                }`}
              >
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-4">
                  <span className="display text-5xl">{plan.price}</span>{" "}
                  <span className="text-ink-soft">{plan.period}</span>
                </p>
                <ul className="mt-7 space-y-3">
                  {plan.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <Check className="size-5 text-paid shrink-0 mt-0.5" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`mt-9 h-12 px-6 rounded-md font-semibold inline-grid place-items-center ${
                    plan.featured
                      ? "bg-ballpoint text-white hover:bg-ballpoint-dark"
                      : "border border-ink/25 hover:border-ink"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-28">
          <h2 className="display text-4xl sm:text-5xl">Questions</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="cursor-pointer list-none flex justify-between gap-6 font-semibold text-lg">
                  {q}
                  <span
                    className="text-ballpoint text-2xl leading-none group-open:rotate-45 transition-transform"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-ink-soft max-w-prose">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-wrap justify-between gap-6 text-sm text-ink-soft">
          <p>
            <span className="display text-lg text-ink">dueday</span>
          </p>
          <p className="max-w-md">
            Dueday is a fictional product. This site is a concept project for a
            web development portfolio; all data in the demo is made up.
          </p>
        </div>
      </footer>
    </>
  );
}
