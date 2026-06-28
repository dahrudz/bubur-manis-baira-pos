"use client";

import { MaterialIcon } from "./material-icon";
import { formatRupiah } from "@/lib/format";
import type { CartLine } from "@/lib/types";

interface MobileCheckoutLineProps {
  line: CartLine;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
}

export function MobileCheckoutLine({
  line,
  onIncrement,
  onDecrement,
}: MobileCheckoutLineProps) {
  return (
    <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm">
      <h3 className="font-section-title text-section-title text-on-surface">
        {line.item.name}
      </h3>
      <p className="mt-1 text-sm text-on-surface-variant">
        Rp {line.item.price.toLocaleString("id-ID")} / unit
      </p>

      <div className="mt-3 flex items-center rounded-full border border-outline-variant bg-surface-container p-1 w-fit">
        <button
          onClick={() => onDecrement(line.item.id)}
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-surface-container-highest active-scale"
        >
          <MaterialIcon name="remove" className="text-[16px]" />
        </button>
        <span className="min-w-[32px] px-2 text-center text-base font-semibold">
          {line.quantity}
        </span>
        <button
          onClick={() => onIncrement(line.item.id)}
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-surface-container-highest active-scale"
        >
          <MaterialIcon name="add" className="text-[16px]" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-outline-variant pt-3">
        <span className="text-sm text-on-surface-variant">Total</span>
        <span className="font-price-display text-price-display text-primary">
          {formatRupiah(line.item.price * line.quantity)}
        </span>
      </div>
    </div>
  );
}
