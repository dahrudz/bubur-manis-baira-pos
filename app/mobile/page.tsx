"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { BottomNav } from "@/components/bottom-nav";
import { MobileCartSummary } from "@/components/mobile-cart-summary";
import { categoryChips } from "@/lib/menu-data";
import { useMenu } from "@/lib/use-menu";
import { formatRupiah } from "@/lib/format";
import { useMobileCart } from "@/lib/mobile-cart-context";

export default function MobileMenuPage() {
  const [activeChip, setActiveChip] = useState(categoryChips[0]);
  const { addToCart, increment, decrement, totalItems, subtotal, lines } = useMobileCart();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-main">
      <header className="bg-surface flex justify-between items-center h-20 px-container-padding w-full border-b border-outline-variant z-40 sticky top-0">
        <h1 className="font-store-name text-store-name text-primary">
          Brew &amp; Sip POS
        </h1>
        <div className="flex items-center gap-4">
          <button className="w-touch-target-min h-touch-target-min flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
            <MaterialIcon name="schedule" className="text-primary" />
          </button>
          <button className="w-touch-target-min h-touch-target-min flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
            <MaterialIcon name="account_circle" className="text-primary" />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <section className="px-container-padding pt-6 space-y-6">
          <div className="relative group">
            <MaterialIcon
              name="search"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              className="w-full h-[56px] pl-12 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-body-main"
              placeholder="Search sweet porridges..."
              type="text"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {categoryChips.map((chip) => (
              <button
                key={chip}
                onClick={() => setActiveChip(chip)}
                className={
                  chip === activeChip
                    ? "active-pill whitespace-nowrap px-6 py-2 rounded-full bg-surface-container text-on-surface-variant font-medium transition-all h-touch-target-min flex items-center"
                    : "whitespace-nowrap px-6 py-2 rounded-full bg-surface-container text-on-surface-variant font-medium hover:bg-surface-container-high transition-all h-touch-target-min flex items-center"
                }
              >
                {chip}
              </button>
            ))}
          </div>
        </section>

        <section className="px-container-padding mt-4">
          <h2 className="font-section-title text-section-title mb-4">
            Indonesian Sweet Porridges
          </h2>
          <div className="grid grid-cols-2 gap-product-card-gap">
            {(() => {
              const { items, loading, error } = useMenu();

              if (loading) return <div className="col-span-full">Loading menu...</div>;
              if (error) return <div className="col-span-full text-error">Error loading menu: {error}</div>;

              return items.map((item) => {
                const quantity = lines.find((line) => line.item.id === item.id)?.quantity ?? 0;

                return (
                  <div
                    key={item.id}
                    className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col group active:scale-95 transition-transform duration-100"
                  >
                    <div className="aspect-square relative overflow-hidden">
                      <Image
                        alt={item.alt ?? item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        src={item.imageUrl}
                      />
                      {item.badge && (
                        <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-lg font-bold">
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="p-3 flex flex-col flex-1">
                      <span className="font-menu-name text-menu-name text-on-surface mb-1">
                        {item.name}
                      </span>
                      <div className="mt-auto space-y-1.5">
                        <span className="block font-price-display text-price-display text-primary">
                          {formatRupiah(item.price)}
                        </span>
                        {quantity === 0 ? (
                          <button
                            onClick={() => addToCart(item)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-all hover:opacity-90 active:scale-90"
                          >
                            <MaterialIcon name="add" className="text-[18px]" />
                          </button>
                        ) : (
                          <div className="flex w-fit items-center rounded-full border border-outline-variant bg-surface-container p-0.5">
                            <button
                              onClick={() => decrement(item.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-surface-container-highest active-scale"
                            >
                              <MaterialIcon name="remove" className="text-[14px]" />
                            </button>
                            <span className="min-w-[20px] px-1 text-center text-sm font-semibold">
                              {quantity}
                            </span>
                            <button
                              onClick={() => increment(item.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-surface-container-highest active-scale"
                            >
                              <MaterialIcon name="add" className="text-[14px]" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </section>
      </main>

      <MobileCartSummary count={totalItems} total={subtotal} />

      <BottomNav />
    </div>
  );
}
