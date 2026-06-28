"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { formatRupiah } from "@/lib/format";

function SuccessContent() {
  // The change amount shown here must always come from the transaction
  // that was just completed (passed via the URL from the checkout page),
  // never from a hardcoded value or a previous transaction.
  const searchParams = useSearchParams();
  const change = Number(searchParams.get("change") ?? 0);

  return (
    <div className="bg-background font-body-main text-on-background overflow-hidden min-h-screen relative">
      {/* Blurred background shell, decorative only */}
      <div className="flex h-screen w-full blur-[2px] opacity-60">
        <aside className="hidden md:flex flex-col h-full py-6 bg-surface-container-low border-r border-outline-variant w-64 shrink-0">
          <div className="px-6 mb-8">
            <span className="font-store-name text-store-name text-on-surface">
              Brew &amp; Sip
            </span>
          </div>
          <nav className="flex-1 space-y-1">
            <div className="bg-primary-container text-on-primary-container rounded-xl mx-2 flex items-center px-4 py-3 cursor-pointer">
              <MaterialIcon name="restaurant_menu" className="mr-3" />
              <span className="font-menu-name text-menu-name">Menu</span>
            </div>
            <div className="text-on-surface-variant rounded-xl mx-2 flex items-center px-4 py-3 cursor-pointer">
              <MaterialIcon name="receipt_long" className="mr-3" />
              <span className="font-menu-name text-menu-name">Orders</span>
            </div>
          </nav>
        </aside>
        <main className="flex-1 flex flex-col min-w-0">
          <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant">
            <h1 className="font-store-name text-store-name text-primary">
              POS Terminal
            </h1>
          </header>
          <div className="flex-1 p-container-padding grid grid-cols-2 lg:grid-cols-3 gap-product-card-gap">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl h-40" />
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl h-40" />
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl h-40" />
          </div>
        </main>
      </div>

      {/* Success dialog overlay */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/20 backdrop-blur-sm">
        <div className="bg-surface-container-lowest w-full max-w-md rounded-[32px] overflow-hidden shadow-[0px_20px_50px_rgba(0,0,0,0.15)] animate-scale-in border border-outline-variant/30">
          <div className="p-10 flex flex-col items-center text-center">
            <div className="w-32 h-32 mb-8 relative transform hover:rotate-3 transition-transform cursor-pointer">
              <Image
                alt="Success"
                fill
                className="object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5JIsUj84l2EF5jac3KEwtst62MOpWTvHCYjCf9JpsIordG32-JdddZPAygi5ygC-ypgeOAozutc8BT6zWehHlGiB6b5R7z9iu6oazgic5HiFum-82Nju4Zn6LDhknoaFhfBxgOJS6JD22UL4KPDUf-GyOSoYAu8trjwewer7a7NeFQeKgNCDHEvJbFEmpF_sxKCH0aqQXo-CLKEL4TrHZ9sNcUQD7uqkXcIOzjevk9egsQycUSJHFVm5sxxbDXPtqpzzNWiPlWkMt"
              />
            </div>
            <h2 className="font-store-name text-[28px] text-primary mb-2">
              Transaction Successful
            </h2>
            <p className="font-body-main text-on-surface-variant mb-6">
              Payment received and processed.
            </p>
            <div className="w-full bg-primary-container/10 border border-primary-container rounded-2xl p-6 mb-10">
              <p className="text-on-primary-container font-caption uppercase tracking-wider mb-1">
                Change to return
              </p>
              <p className="text-primary text-[36px] font-extrabold font-price-display">
                {formatRupiah(change)}
              </p>
            </div>
            <div className="w-full space-y-3">
              <button className="w-full h-[56px] bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-on-primary-fixed-variant transition-colors active:scale-95">
                <MaterialIcon name="print" />
                Print Receipt
              </button>
              <Link
                href="/"
                className="w-full h-[56px] bg-surface-container-high text-on-surface rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors active:scale-95"
              >
                <MaterialIcon name="add_circle" />
                New Transaction
              </Link>
            </div>
          </div>
          <div className="h-2 w-full bg-gradient-to-r from-primary via-primary-fixed-dim to-primary" />
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
