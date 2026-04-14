import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flowpay – Financial Infrastructure for the Internet",
  description:
    "Accept payments, send payouts, and manage your business online. Trusted by millions of companies worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
