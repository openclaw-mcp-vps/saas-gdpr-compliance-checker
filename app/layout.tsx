import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Compliance Checker — Scan Your SaaS for Compliance Gaps",
  description: "Crawls your SaaS app to check privacy policies, cookie usage, and data collection forms against GDPR requirements. Get actionable reports instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="67df13e8-60ec-48bc-9b27-c87934997a18"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
