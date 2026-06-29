"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { saveTransaction } from "@/lib/save-transaction";

interface ReviewLine {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

const initialLines: ReviewLine[] = [
  { id: "item1", name: "Bubur Manis Lengkap", unitPrice: 45000, quantity: 2 },
  { id: "item2", name: "Creamy Cendol", unitPrice: 25000, quantity: 1 },
];

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "back"];

export default function CheckoutPage() {
  const router = useRouter();
  const [lines, setLines] = useState(initialLines);
  const [cash, setCash] = useState("150000");

  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;
  const cashValue = parseInt(cash || "0", 10);
  const change = cashValue - total;

  function updateQty(id: string, delta: number) {
    setLines((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, quantity: Math.max(0, l.quantity + delta) } : l
      )
    );
  }

  function pressKey(key: string) {
    if (key === "back") {
      setCash((c) => c.slice(0, -1) || "0");
      return;
    }
    setCash((c) => {
      const next = (c === "0" ? "" : c) + key;
      return next.slice(0, 9);
    });
  }

  function handleComplete() {
    // Capture this transaction's real figures first — validating and
    // persisting to Supabase before navigating.
    (async () => {
      if (lines.length === 0) {
        alert("Cannot complete an empty transaction.");
        return;
      }

      if (cashValue < total) {
        alert("Insufficient cash received.");
        return;
      }

      const cartLines = lines.map((l) => ({
        item: { id: l.id, name: l.name, price: l.unitPrice, imageUrl: "" },
        quantity: l.quantity,
      }));

      try {
        await saveTransaction({
          lines: cartLines,
          subtotal,
          tax,
          total,
          cashReceived: cashValue,
          change,
        });

        // Only clear UI state and navigate after successful save
        setCash("0");
        setLines((prev) => prev.map((l) => ({ ...l, quantity: 0 })));

        const params = new URLSearchParams({
          subtotal: String(subtotal),
          tax: String(tax),
          total: String(total),
          cash: String(cashValue),
          change: String(change),
        });

        router.push(`/mobile/success?${params.toString()}`);
      } catch (err: any) {
        console.error("Failed to save transaction:", err);
        alert(err?.message ?? "Failed to save transaction. Please try again.");
      }
    })();
  }

  return (
    <div className="bg-background text-on-background font-body-main antialiased overflow-hidden h-screen flex flex-col">
      <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant z-10">
        <div className="flex items-center gap-4">
          <Link
            href="/mobile"
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95"
          >
            <MaterialIcon name="arrow_back" />
          </Link>
          <h1 className="font-store-name text-store-name text-primary">
            Checkout
          </h1>
        </div>
        <span className="font-caption text-caption text-on-surface-variant">
          Order #8821
        </span>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
        <div className="px-container-padding py-6 space-y-8">
          <section className="space-y-4">
            <h2 className="font-section-title text-section-title text-on-surface">
              Review Items
            </h2>
            <div className="space-y-3">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className="flex items-center justify-between p-4 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-section-title text-section-title text-on-surface">
                      {line.name}
                    </span>
                    <span className="font-caption text-caption text-on-surface-variant">
                      Rp {line.unitPrice.toLocaleString("id-ID")} / unit
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="flex items-center bg-surface-container rounded-lg p-1 border border-outline-variant">
                      <button
                        onClick={() => updateQty(line.id, -1)}
                        className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-surface-variant transition-colors"
                      >
                        <MaterialIcon name="remove" className="text-lg" />
                      </button>
                      <span className="w-10 text-center font-bold text-on-surface">
                        {line.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(line.id, 1)}
                        className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-surface-variant transition-colors"
                      >
                        <MaterialIcon name="add" className="text-lg" />
                      </button>
                    </div>
                    <span className="font-price-display text-price-display text-on-surface">
                      Rp {(line.unitPrice * line.quantity).toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-secondary-container/30 p-6 rounded-2xl border border-secondary-container space-y-3">
            <div className="flex justify-between items-center text-on-secondary-container">
              <span className="font-body-main text-body-main">Subtotal</span>
              <span className="font-body-main text-body-main font-semibold">
                Rp {subtotal.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="flex justify-between items-center text-on-secondary-container">
              <span className="font-body-main text-body-main">Tax (10%)</span>
              <span className="font-body-main text-body-main font-semibold">
                Rp {tax.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="pt-3 border-t border-secondary-container flex justify-between items-center">
              <span className="font-section-title text-section-title text-on-surface">
                Total Amount
              </span>
              <span className="font-store-name text-store-name text-primary text-right">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-section-title text-section-title text-on-surface">
              Cash Received
            </h2>
            <div className="flex flex-col gap-6">
              <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-2xl">
                  Rp
                </div>
                <input
                  className="w-full h-[72px] bg-surface-container-lowest border-2 border-outline rounded-2xl pl-16 pr-6 text-3xl font-bold text-on-surface focus:border-primary transition-all outline-none"
                  readOnly
                  type="text"
                  value={cashValue.toLocaleString("id-ID")}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {keys.map((key) =>
                  key === "back" ? (
                    <button
                      key={key}
                      onClick={() => pressKey(key)}
                      className="keypad-button h-[64px] rounded-xl bg-error-container text-on-error-container font-bold text-xl transition-all active:scale-95 flex items-center justify-center"
                    >
                      <MaterialIcon name="backspace" />
                    </button>
                  ) : (
                    <button
                      key={key}
                      onClick={() => pressKey(key)}
                      className="keypad-button h-[64px] rounded-xl bg-surface-container-high font-bold text-xl text-on-surface transition-all active:scale-95"
                    >
                      {key}
                    </button>
                  )
                )}
              </div>

              <div className="flex justify-between items-center px-4">
                <span className="font-body-main text-on-surface-variant">
                  Change Due
                </span>
                <span
                  className={
                    change < 0
                      ? "font-price-display text-price-display text-error"
                      : "font-price-display text-price-display text-tertiary"
                  }
                >
                  {change < 0
                    ? "Insufficient Cash"
                    : `Rp ${change.toLocaleString("id-ID")}`}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-container-padding bg-surface/80 backdrop-blur-lg border-t border-outline-variant z-20">
        <button
          onClick={handleComplete}
          className="w-full h-14 bg-primary text-on-primary font-bold text-lg rounded-xl shadow-lg shadow-primary/20 hover:bg-on-primary-fixed-variant transition-all active:scale-[0.98] flex items-center justify-center gap-3"
        >
          <MaterialIcon name="check_circle" />
          Complete Transaction
        </button>
      </div>
    </div>
  );
}
