"use client";

import Image from "next/image";
import { MaterialIcon } from "@/components/material-icon";
import { TopAppBar } from "@/components/top-app-bar";
import { SideNav } from "@/components/side-nav";
import { BottomNav } from "@/components/bottom-nav";
import { ProductCard } from "@/components/product-card";
import { useMenu } from "@/lib/use-menu";

export default function EmptyStatePage() {
  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <TopAppBar />
      <main className="flex flex-1 overflow-hidden">
        <SideNav />

        <section className="flex-1 overflow-y-auto p-container-padding bg-background">
          <div className="bg-secondary-container/30 -mx-container-padding -mt-container-padding px-container-padding py-3 mb-6 border-b border-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-tertiary rounded-full animate-pulse" />
              <p className="text-caption font-caption text-on-secondary-container">
                No transactions yet today. Ready for the first guest!
              </p>
            </div>
          </div>

          <h2 className="font-section-title text-section-title mb-8">
            All Categories
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-product-card-gap">
            {(() => {
              const { items, loading, error } = useMenu();

              if (loading) return <div className="col-span-full">Loading menu...</div>;
              if (error) return <div className="col-span-full text-error">Error loading menu: {error}</div>;

              return items.map((item) => (
                <ProductCard key={item.id} item={item} onAdd={() => {}} />
              ));
            })()}
          </div>
        </section>

        <aside className="hidden lg:flex flex-col w-[380px] bg-white border-l border-outline-variant h-full shrink-0">
          <div className="p-6 border-b border-outline-variant">
            <div className="flex justify-between items-center">
              <h2 className="font-section-title text-section-title text-on-surface">
                Current order
              </h2>
              <button className="text-error font-bold text-caption hover:underline transition-all active-scale">
                Clear All
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-48 h-48 mb-6 relative overflow-hidden rounded-2xl grayscale opacity-60">
              <Image
                alt="Empty cart illustration"
                fill
                className="object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEkBssB6ifM_iY3HOMv_vIpaBACkjezt7BfwydztLtYBVJ6YWJZcsaLs5_hDPh6sTmHckMBrse_mevZmqOAQEf_2afnRQu9H1Ix-R6fGxLnhzfQ2da4ny5rjVYLrU4Yadu1MZt9_A6HwB7tTvzMUTMx9nyVC_32elt4CqKBaFOaGRz08O4-ngUccVhxlg4QLk5gwgZb9Tqe8BbGvmEEJDz1pA5TKaU2s3Bka5prtRjTbXEPlm-C-cD5PI4lnoQ-xCszX3tLyQU4VBv"
              />
            </div>
            <h3 className="font-menu-name text-menu-name text-on-surface mb-2">
              No items selected.
            </h3>
            <p className="text-caption font-body-main text-on-surface-variant max-w-[200px]">
              Start adding delicious drinks and treats to begin a new sale.
            </p>
          </div>

          <div className="p-6 bg-surface-container-low mt-auto space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-on-surface-variant">
                <span className="text-caption">Subtotal</span>
                <span className="font-price-display text-caption">$0.00</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span className="text-caption">Tax (8%)</span>
                <span className="font-price-display text-caption">$0.00</span>
              </div>
              <div className="border-t border-dashed border-outline-variant pt-2 flex justify-between items-center">
                <span className="font-section-title text-section-title text-on-surface">
                  Total
                </span>
                <span className="font-price-display text-[24px] text-primary">
                  $0.00
                </span>
              </div>
            </div>
            <button
              disabled
              className="w-full h-[56px] bg-surface-container-highest text-on-secondary-container/50 font-bold rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
            >
              <MaterialIcon name="payments" />
              Pay Now
            </button>
          </div>
        </aside>
      </main>

      <BottomNav />
    </div>
  );
}
