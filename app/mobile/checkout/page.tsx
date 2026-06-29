"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { BottomNav } from "@/components/bottom-nav";
import { MobileCheckoutLine } from "@/components/mobile-checkout-line";
import { useMobileCart } from "@/lib/mobile-cart-context";
import { formatRupiah } from "@/lib/format";
import type { TransactionSnapshot } from "@/lib/types";
import { saveTransaction } from "@/lib/save-transaction";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "back"];

function formatCashInput(value: string) {
  return value.replace(/^0+(?!$)/, "");
}

export default function MobileCheckoutPage() {
  const router = useRouter();
  const { lines, increment, decrement, clear, subtotal, totalItems } = useMobileCart();
  const [cash, setCash] = useState("0");

  const tax = useMemo(() => Math.round(subtotal * 0.1), [subtotal]);
  const total = subtotal + tax;
  const cashValue = parseInt(cash || "0", 10);
  const change = cashValue - total;

  function pressKey(key: string) {
    setCash((prev) => {
      if (key === "back") {
        const next = prev.slice(0, -1) || "0";
        return formatCashInput(next);
      }
      const next = prev === "0" ? key : prev + key;
      return formatCashInput(next).slice(0, 9) || "0";
    });
  }

  function handleComplete() {
    const snapshot: TransactionSnapshot = {
      subtotal,
      tax,
      total,
      cashReceived: cashValue,
      change,
    };

    (async () => {
      if (lines.length === 0) {
        alert("Cannot complete an empty cart.");
        return;
      }

      if (snapshot.cashReceived < snapshot.total) {
        alert("Insufficient cash received.");
        return;
      }

      try {
        await saveTransaction({
          lines,
          subtotal: snapshot.subtotal,
          tax: snapshot.tax,
          total: snapshot.total,
          cashReceived: snapshot.cashReceived,
          change: snapshot.change,
        });

        clear();
        router.push(
          `/mobile/success?subtotal=${snapshot.subtotal}&tax=${snapshot.tax}&total=${snapshot.total}&cash=${snapshot.cashReceived}&change=${snapshot.change}`
        );
      } catch (err: any) {
        console.error("Failed to save transaction:", err);
        alert(err?.message ?? "Failed to save transaction. Please try again.");
      }
    })();
  }

  if (lines.length === 0) {
    return (
      <div className="bg-background min-h-screen text-on-background font-body-main flex flex-col">
        <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant z-10">
          <Link
            href="/mobile"
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95"
          >
            <MaterialIcon name="arrow_back" />
          </Link>
          <h1 className="font-store-name text-store-name text-primary">Checkout</h1>
          <div className="w-12" />
        </header>
        <main className="flex-1 flex flex-col items-center justify-center px-container-padding pb-32">
          <div className="max-w-md w-full flex flex-col items-center text-center space-y-8">
            <div className="relative w-64 h-64 animate-float">
              <div className="absolute inset-0 bg-primary-container/10 rounded-full blur-3xl" />
              <div className="relative z-10 w-full h-full bg-surface-container-lowest rounded-full" />
            </div>
            <div className="space-y-3">
              <h2 className="font-section-title text-section-title text-on-surface">
                No items in cart
              </h2>
              <p className="font-body-main text-on-surface-variant max-w-xs mx-auto">
                Your cart is empty. Add items from the menu to continue.
              </p>
            </div>
            <Link
              href="/mobile"
              className="w-full bg-primary text-white h-[56px] rounded-xl font-menu-name text-menu-name shadow-sm hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <MaterialIcon name="search" /> Browse Menu
            </Link>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background font-body-main min-h-screen flex flex-col">
      <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant z-10">
        <div className="flex items-center gap-4">
          <Link
            href="/mobile"
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95"
          >
            <MaterialIcon name="arrow_back" />
          </Link>
          <h1 className="font-store-name text-store-name text-primary">Checkout</h1>
        </div>
        <span className="font-caption text-caption text-on-surface-variant">
          {totalItems} items
        </span>
      </header>

      <main className="flex-1 overflow-y-auto pb-40">
        <div className="px-container-padding py-6 space-y-6">
          <section className="space-y-4">
            <h2 className="font-section-title text-section-title text-on-surface">
              Review Items
            </h2>
            <div className="space-y-4">
              {lines.map((line) => (
                <MobileCheckoutLine
                  key={line.item.id}
                  line={line}
                  onIncrement={increment}
                  onDecrement={decrement}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4 rounded-3xl border border-outline-variant bg-surface-container-lowest p-5">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Tax (10%)</span>
              <span>{formatRupiah(tax)}</span>
            </div>
            <div className="pt-4 border-t border-outline-variant flex justify-between items-center">
              <span className="font-section-title text-section-title">Total Amount</span>
              <span className="font-store-name text-store-name text-primary">
                {formatRupiah(total)}
              </span>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-section-title text-section-title text-on-surface">
              Cash Received
            </h2>
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-2xl">
                  Rp
                </div>
                <input
                  readOnly
                  type="text"
                  value={cashValue.toLocaleString("id-ID")}
                  className="w-full h-[72px] bg-surface-container-lowest border-2 border-outline-variant rounded-2xl pl-16 pr-6 text-3xl font-bold text-on-surface focus:border-primary transition-all outline-none"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {keys.map((key) =>
                  key === "back" ? (
                    <button
                      key={key}
                      onClick={() => pressKey(key)}
                      className="h-[64px] rounded-xl bg-error-container text-on-error-container font-bold text-xl transition-all active:scale-95 flex items-center justify-center"
                    >
                      <MaterialIcon name="backspace" />
                    </button>
                  ) : (
                    <button
                      key={key}
                      onClick={() => pressKey(key)}
                      className="h-[64px] rounded-xl bg-surface-container-high font-bold text-xl text-on-surface transition-all active:scale-95"
                    >
                      {key}
                    </button>
                  )
                )}
              </div>
              <div className="flex justify-between items-center px-4">
                <span className="font-body-main text-on-surface-variant">Change Due</span>
                <span
                  className={
                    change < 0
                      ? "font-price-display text-price-display text-error"
                      : "font-price-display text-price-display text-tertiary"
                  }
                >
                  {change < 0
                    ? "Insufficient Cash"
                    : formatRupiah(change)}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* BottomNav is a fixed 48px tall (h-touch-target-min) and pinned to
          bottom-0. This bar previously also sat at bottom-0 with the same
          z-index, so the nav painted over its bottom ~48px, hiding part of
          the button. Lifting it to bottom-12 (48px) places it directly on
          top of the nav with no overlap. */}
      <div className="fixed inset-x-0 bottom-12 z-50 border-t border-outline-variant bg-background/95 p-4 backdrop-blur-sm">
        <button
          onClick={handleComplete}
          disabled={change < 0}
          className="w-full h-[60px] rounded-2xl bg-primary text-white text-lg font-semibold shadow-lg transition-all hover:shadow-primary-container/30 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Complete Transaction
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
