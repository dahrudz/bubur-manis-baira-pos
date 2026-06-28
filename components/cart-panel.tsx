"use client";

import { useMemo, useState } from "react";
import { MaterialIcon } from "./material-icon";
import { formatRupiah } from "@/lib/format";
import type { CartLine, TransactionSnapshot } from "@/lib/types";

interface CartPanelProps {
  lines: CartLine[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onComplete: (snapshot: TransactionSnapshot) => void;
}

export function CartPanel({
  lines,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onComplete,
}: CartPanelProps) {
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0),
    [lines]
  );
  const tax = 0; // Tax (0%) per original design
  const total = subtotal + tax;

  // Starts at 0 (not a hardcoded demo amount) so that any fresh instance
  // of this panel begins with an empty cash input and a zero change,
  // independent of whatever the previous transaction's values were.
  const [cashReceived, setCashReceived] = useState(0);
  const change = cashReceived - total;

  return (
    <aside className="relative z-20 flex w-full flex-col border-l border-outline-variant bg-surface-container-low shadow-2xl xl:w-[390px]">
      <div className="flex items-center justify-between border-b border-outline-variant bg-surface px-4 py-4 md:px-5">
        <div className="flex items-center gap-2">
          <MaterialIcon name="shopping_cart" className="text-primary" />
          <h2 className="font-section-title text-section-title text-on-surface">
            Current Order
          </h2>
        </div>
        <button
          onClick={onClear}
          className="rounded-full px-3 py-1 text-sm font-semibold text-error transition-colors hover:bg-error-container"
        >
          Clear All
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto cart-scroll p-3 md:p-4">
        {lines.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-outline-variant/70 bg-surface-container-lowest p-6 text-center text-sm text-on-surface-variant">
            No items selected.
          </div>
        )}
        {lines.map((line) => (
          <div
            key={line.item.id}
            className="flex flex-col gap-3 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-3 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-menu-name text-menu-name text-on-surface">
                {line.item.name}
              </span>
              <button
                onClick={() => onRemove(line.item.id)}
                className="text-on-surface-variant transition-colors hover:text-error"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center rounded-full border border-outline-variant bg-surface-container p-1">
                <button
                  onClick={() => onDecrement(line.item.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface-container-highest active-scale"
                >
                  <MaterialIcon name="remove" className="text-[18px]" />
                </button>
                <span className="min-w-8 px-3 text-center text-base font-semibold">
                  {line.quantity}
                </span>
                <button
                  onClick={() => onIncrement(line.item.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface-container-highest active-scale"
                >
                  <MaterialIcon name="add" className="text-[18px]" />
                </button>
              </div>
              <span className="text-right font-price-display text-[16px] text-on-surface">
                {formatRupiah(line.item.price * line.quantity)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4 border-t border-outline-variant bg-surface p-4 md:p-5">
        <div className="space-y-2 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-4">
          <div className="flex justify-between text-sm text-on-surface-variant">
            <span>Subtotal</span>
            <span>{formatRupiah(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-on-surface-variant">
            <span>Tax (0%)</span>
            <span>{formatRupiah(tax)}</span>
          </div>
          <div className="flex justify-between border-t border-outline-variant pt-3 font-section-title text-section-title text-on-surface">
            <span>Total</span>
            <span className="text-primary">{formatRupiah(total)}</span>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-4">
          <label className="mb-1 block font-caption text-on-surface-variant">
            Cash Received
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-on-surface-variant">
              Rp
            </span>
            <input
              className="h-[56px] w-full rounded-xl border-2 border-outline-variant pl-12 pr-4 text-xl font-bold focus:border-primary focus:ring-0"
              type="text"
              value={cashReceived.toLocaleString("id-ID")}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setCashReceived(digits ? parseInt(digits, 10) : 0);
              }}
            />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-secondary-container px-4 py-3">
            <span className="font-caption text-on-secondary-container">Change</span>
            <span className="font-price-display text-on-secondary-container">
              {change < 0 ? "Insufficient" : formatRupiah(change)}
            </span>
          </div>
        </div>

        <button
          onClick={() =>
            onComplete({ subtotal, tax, total, cashReceived, change })
          }
          disabled={lines.length === 0 || change < 0}
          className="flex h-[60px] w-full items-center justify-center gap-3 rounded-2xl bg-primary text-lg font-semibold text-on-primary shadow-lg transition-all hover:shadow-primary-container/30 active-scale disabled:cursor-not-allowed disabled:opacity-40"
        >
          <MaterialIcon name="check_circle" />
          Complete Transaction
        </button>
      </div>
    </aside>
  );
}
