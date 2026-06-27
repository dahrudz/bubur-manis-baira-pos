"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { BottomNav } from "@/components/bottom-nav";
import { menuItems, categoryChips } from "@/lib/menu-data";
import { formatRupiah } from "@/lib/format";

export default function MobileMenuPage() {
  const [activeChip, setActiveChip] = useState(categoryChips[0]);
  const [count, setCount] = useState(2);
  const [total, setTotal] = useState(50000);

  function addToCart(price: number) {
    setCount((c) => c + 1);
    setTotal((t) => t + price);
  }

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
            {menuItems.map((item) => (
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
                <div className="p-4 flex flex-col flex-1">
                  <span className="font-menu-name text-menu-name text-on-surface mb-2">
                    {item.name}
                  </span>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-price-display text-price-display text-primary">
                      {formatRupiah(item.price)}
                    </span>
                    <button
                      onClick={() => addToCart(item.price)}
                      className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:opacity-90 active:scale-90 transition-all"
                    >
                      <MaterialIcon name="add" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full z-50 p-4 bg-transparent pointer-events-none">
        <Link
          href="/checkout"
          className="max-w-md mx-auto pointer-events-auto bg-primary text-white rounded-2xl shadow-2xl p-4 flex items-center justify-between transform transition-all duration-300 hover:scale-[1.02] cursor-pointer"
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
            <span className="font-bold uppercase tracking-wider text-sm">
              View Cart
            </span>
            <MaterialIcon name="chevron_right" />
          </div>
        </Link>
      </div>

      <BottomNav />
    </div>
  );
}
