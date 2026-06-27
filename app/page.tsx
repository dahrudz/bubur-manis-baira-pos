"use client";

import { useRouter } from "next/navigation";
import { TopAppBar } from "@/components/top-app-bar";
import { SideNav } from "@/components/side-nav";
import { BottomNav } from "@/components/bottom-nav";
import { ProductCard } from "@/components/product-card";
import { CartPanel } from "@/components/cart-panel";
import { CategoryChips } from "@/components/category-chips";
import { menuItems } from "@/lib/menu-data";
import { useCart } from "@/lib/use-cart";

export default function HomePage() {
  const router = useRouter();
  const { lines, addToCart, increment, decrement, remove, clear } = useCart([
    { item: menuItems[0], quantity: 2 },
    { item: menuItems[3], quantity: 1 },
  ]);

  const selectedCounts = lines.reduce<Record<string, number>>((acc, line) => {
    acc[line.item.id] = line.quantity;
    return acc;
  }, {});

  function handleComplete() {
    router.push("/success");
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
