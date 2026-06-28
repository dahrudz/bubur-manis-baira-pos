"use client";

import { MobileCartProvider } from "@/lib/mobile-cart-context";

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MobileCartProvider>{children}</MobileCartProvider>;
}
