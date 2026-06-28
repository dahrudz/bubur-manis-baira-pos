"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopAppBar } from "@/components/top-app-bar";
import { SideNav } from "@/components/side-nav";
import { BottomNav } from "@/components/bottom-nav";
import { ProductCard } from "@/components/product-card";
import { CartPanel } from "@/components/cart-panel";
import { CategoryChips } from "@/components/category-chips";
import { menuItems } from "@/lib/menu-data";
import { useCart } from "@/lib/use-cart";
import type { TransactionSnapshot } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  // The cart always starts empty. It used to be seeded with two demo
  // items, which meant that any time this page's component happened to
  // remount (e.g. after a transaction), the "fresh" cart wasn't actually
  // empty — it silently came back with the same two demo items, which
  // looked indistinguishable from "the previous cart was retained."
  const { lines, addToCart, increment, decrement, remove, clear } = useCart([]);

  // Bumped every time a transaction completes. Used as CartPanel's `key`
  // so a brand-new transaction always gets a brand-new CartPanel instance
  // (and therefore a guaranteed-fresh cash/change state), regardless of
  // whether Next.js's router cache keeps this page's component alive
  // across the "/" <-> "/success" navigation.
  const [transactionId, setTransactionId] = useState(0);

  const selectedCounts = lines.reduce<Record<string, number>>((acc, line) => {
    acc[line.item.id] = line.quantity;
    return acc;
  }, {});

  function handleComplete(snapshot: TransactionSnapshot) {
    // Reset the transaction now, at the point of completion, rather than
    // hoping a future navigation will remount the page and reset it for us.
    clear();
    setTransactionId((id) => id + 1);

    // Carry the just-completed transaction's real figures over to the
    // Success screen via the URL, rather than having that screen guess
    // or hardcode a value. Query params are inherently scoped to this one
    // navigation, so there's no shared/stale state to accidentally reuse.
    const params = new URLSearchParams({
      subtotal: String(snapshot.subtotal),
      tax: String(snapshot.tax),
      total: String(snapshot.total),
      cash: String(snapshot.cashReceived),
      change: String(snapshot.change),
    });
    router.push(`/success?${params.toString()}`);
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <TopAppBar />
      <main className="flex flex-1 overflow-hidden">
        <SideNav />

        <section className="flex-1 overflow-y-auto bg-background p-4 md:p-5 xl:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-section-title text-section-title text-on-surface">
              All Categories
            </h2>
            <CategoryChips />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-6">
            {menuItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onAdd={addToCart}
                selectedCount={selectedCounts[item.id] ?? 0}
              />
            ))}
          </div>
        </section>

        <CartPanel
          key={transactionId}
          lines={lines}
          onIncrement={increment}
          onDecrement={decrement}
          onRemove={remove}
          onClear={clear}
          onComplete={handleComplete}
        />
      </main>

      <BottomNav />
    </div>
  );
}
