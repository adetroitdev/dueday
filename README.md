# Dueday

A marketing site and working dashboard for a fictional invoicing product aimed at tradespeople: landscapers, plumbers, cleaners and other small service businesses. Built with Next.js, React, TypeScript, Tailwind CSS and Recharts.

> **Concept project.** Dueday is not a real product. It was built as a web development portfolio piece, and all customer and invoice data in the demo is made up.

![Dashboard overview](public/screenshot-dashboard.png)

## What it shows

**Landing page (`/`)**
- An interactive hero: a carbonless invoice pad (white, canary and pink copies) that stamps PAID when you press **Mark as paid**.
- A three-step "how it works" section, a features list, two-plan pricing, and an FAQ built on native `<details>`.

**Dashboard (`/dashboard`)**
- **Overview.** Headline numbers (collected in the last 30 days, waiting to be paid, past due, average days to get paid), a monthly collections chart with a custom tooltip and a "view as table" fallback, unpaid money broken down by how late it is, and a "needs a nudge" list.
- **Invoices.** Status filters synced to the URL (`?status=Overdue`), search, sortable columns with `aria-sort`, running totals, and an empty state. Clicking an invoice opens a slide-over drawer.
- **Invoice drawer.** An accessible dialog (focus management, Escape to close) with **Mark as paid**, **Send reminder** and **Send invoice** actions. These update the whole dashboard live and confirm with a toast.
- **Customers.** Ranked by amount owed, with flags for past-due invoices.

**Engineering details**
- Demo data comes from a seeded generator relative to today's date, so the dashboard always looks current. Jobs are seasonal: no snow plowing in July.
- State is shared through a small React context store; derived figures are memoized.
- Status is never shown by color alone: every badge pairs an icon with a word.
- Responsive from phone to desktop: the sidebar becomes a top bar, and table columns collapse on small screens.

| Landing hero | Invoice drawer |
| --- | --- |
| ![Landing](public/screenshot-landing.png) | ![Invoice drawer](public/screenshot-invoice.png) |

## Tech

- Next.js 16 (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- Recharts
- Schibsted Grotesk (self-hosted via Fontsource)
- lucide-react icons

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000, then click **Try the live demo**.

## Deploy

The project deploys to Vercel with no configuration: import the repository and click **Deploy**.
