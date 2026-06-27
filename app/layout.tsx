import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew & Sip POS",
  description: "Brew & Sip cashier point-of-sale terminal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body className="bg-background text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
