"use client";

import Link from "next/link";
import { MaterialIcon } from "./material-icon";
import { formatRupiah } from "@/lib/format";

interface MobileCartSummaryProps {
  count: number;
  total: number;
}

export function MobileCartSummary({ count, total }: MobileCartSummaryProps) {
  return (
    // BottomNav is a fixed 48px tall (h-touch-target-min). This bar sits
    // 58px from the screen bottom, leaving a clean 10px gap above the nav
    // (58 - 48 = 10px) with no overlap.
    <div className="pointer-events-none fixed inset-x-0 bottom-[58px] z-50 px-4">
      <Link
        href="/mobile/checkout"
        className="max-w-md mx-auto pointer-events-auto bg-primary text-white rounded-2xl shadow-2xl p-4 flex items-center justify-between gap-4 transform transition-all duration-300 hover:scale-[1.02]"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <MaterialIcon name="shopping_cart" className="text-3xl" />
            <span className="absolute -top-1 -right-1 bg-white text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {count}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium opacity-80">Current Order</p>
            <p className="font-bold text-lg">{formatRupiah(total)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-sm">View Cart</span>
          <MaterialIcon name="chevron_right" />
        </div>
      </Link>
    </div>
  );
}
