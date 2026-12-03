import type { Metadata } from "next";
import "@fontsource-variable/schibsted-grotesk/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dueday: invoicing for people who work with their hands",
    template: "%s | Dueday",
  },
  description:
    "Send invoices from the job site, remind customers automatically and see who owes you at a glance. (Concept project.)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
