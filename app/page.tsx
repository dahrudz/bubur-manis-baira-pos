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

  function handleComplete() {
    router.push("/success");
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <TopAppBar />
      <main className="flex flex-1 overflow-hidden">
        <SideNav />

        <section className="flex-1 overflow-y-auto p-container-padding bg-background">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-section-title text-section-title">
              All Categories
            </h2>
            <CategoryChips />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-product-card-gap">
            {menuItems.map((item) => (
              <ProductCard key={item.id} item={item} onAdd={addToCart} />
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
