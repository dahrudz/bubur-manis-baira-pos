"use client";

import { useMemo, useState } from "react";
import { MaterialIcon } from "./material-icon";
import { formatRupiah } from "@/lib/format";
import type { CartLine } from "@/lib/types";

interface CartPanelProps {
  lines: CartLine[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onComplete: () => void;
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

  const [cashReceived, setCashReceived] = useState(50000);
  const change = cashReceived - total;

  return (
    <aside className="w-full md:w-96 bg-surface-container-low border-l border-outline-variant flex flex-col shadow-2xl relative z-20">
      <div className="p-6 border-b border-outline-variant bg-surface flex justify-between items-center">
        <div className="flex items-center gap-2">
          <MaterialIcon name="shopping_cart" className="text-primary" />
          <h2 className="font-section-title text-section-title">Current Order</h2>
        </div>
        <button
          onClick={onClear}
          className="text-error font-caption px-3 py-1 rounded hover:bg-error-container transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto cart-scroll p-4 space-y-4">
        {lines.length === 0 && (
          <p className="text-center text-on-surface-variant font-caption mt-8">
            No items selected.
          </p>
        )}
        {lines.map((line) => (
          <div
            key={line.item.id}
            className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3"
          >
            <div className="flex justify-between items-start">
              <span className="font-menu-name text-menu-name text-on-surface">
                {line.item.name}
              </span>
              <button
                onClick={() => onRemove(line.item.id)}
                className="text-on-surface-variant hover:text-error transition-colors"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center border border-outline-variant rounded-full p-1 bg-surface-container">
                <button
                  onClick={() => onDecrement(line.item.id)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-highest transition-colors active-scale"
                >
                  <MaterialIcon name="remove" className="text-[18px]" />
                </button>
                <span className="px-4 font-bold">{line.quantity}</span>
                <button
                  onClick={() => onIncrement(line.item.id)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-highest transition-colors active-scale"
                >
                  <MaterialIcon name="add" className="text-[18px]" />
                </button>
              </div>
              <span className="font-price-display text-[16px] text-on-surface">
                {formatRupiah(line.item.price * line.quantity)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-surface border-t border-outline-variant space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between font-caption text-on-surface-variant">
            <span>Subtotal</span>
            <span>{formatRupiah(subtotal)}</span>
          </div>
          <div className="flex justify-between font-caption text-on-surface-variant">
            <span>Tax (0%)</span>
            <span>{formatRupiah(tax)}</span>
          </div>
          <div className="flex justify-between font-section-title text-section-title pt-2 border-t border-outline-variant">
            <span>Total</span>
            <span className="text-primary">{formatRupiah(total)}</span>
          </div>
        </div>

        <div className="space-y-3 pt-4">
          <label className="block font-caption text-on-surface-variant mb-1">
            Cash Received
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-on-surface-variant">
              Rp
            </span>
            <input
              className="w-full h-[56px] pl-12 pr-4 rounded-xl border-2 border-outline-variant focus:border-primary focus:ring-0 text-xl font-bold"
              type="text"
              value={cashReceived.toLocaleString("id-ID")}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setCashReceived(digits ? parseInt(digits, 10) : 0);
              }}
            />
          </div>
          <div className="flex justify-between items-center py-3 px-4 bg-secondary-container rounded-xl">
            <span className="font-caption text-on-secondary-container">Change</span>
            <span className="font-price-display text-on-secondary-container">
              {change < 0 ? "Insufficient" : formatRupiah(change)}
            </span>
          </div>
        </div>

        <button
          onClick={onComplete}
          disabled={lines.length === 0 || change < 0}
          className="w-full h-[64px] bg-primary text-on-primary rounded-xl font-section-title flex items-center justify-center gap-3 active-scale transition-all shadow-lg hover:shadow-primary-container/30 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <MaterialIcon name="check_circle" />
          Complete Transaction
        </button>
      </div>
    </aside>
  );
}
