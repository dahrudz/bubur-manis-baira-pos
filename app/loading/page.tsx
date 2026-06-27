import { MaterialIcon } from "@/components/material-icon";

function SkeletonTile() {
  return (
    <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden flex flex-col aspect-square">
      <div className="skeleton h-2/3 w-full" />
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="skeleton h-5 w-3/4 rounded" />
        <div className="flex justify-end">
          <div className="skeleton h-6 w-1/3 rounded" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingStatePage() {
  return (
    <div className="bg-background text-on-background flex h-screen overflow-hidden">
      <aside className="hidden md:flex flex-col h-full py-6 bg-surface-container-low border-r border-outline-variant w-64 shrink-0">
        <div className="px-6 mb-8">
          <h1 className="font-store-name text-store-name text-on-surface">
            Brew &amp; Sip
          </h1>
          <p className="font-caption text-caption text-on-surface-variant">
            Station 01
          </p>
        </div>
        <nav className="flex-1 space-y-1 px-2">
          <div className="flex items-center px-4 py-3 bg-primary-container text-on-primary-container rounded-xl mx-2 font-menu-name text-menu-name">
            <MaterialIcon name="restaurant_menu" className="mr-3" />
            <span>Menu</span>
          </div>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 relative">
        <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant">
          <h2 className="font-store-name text-store-name text-primary">
            Brew &amp; Sip POS
          </h2>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <section className="flex-1 overflow-y-auto p-container-padding space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-grid-gutter">
              {["w-32", "w-16", "w-20", "w-28"].map((w, i) => (
                <div
                  key={i}
                  className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant flex flex-col gap-2"
                >
                  <div className="skeleton h-4 w-24 rounded-full" />
                  <div className={`skeleton h-8 ${w} rounded-lg`} />
                </div>
              ))}
            </div>

            <div className="flex gap-3 overflow-x-hidden pb-2">
              {["w-24", "w-32", "w-28", "w-24", "w-36", "w-20"].map((w, i) => (
                <div key={i} className={`skeleton h-10 ${w} rounded-full shrink-0`} />
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-product-card-gap">
              {Array.from({ length: 10 }).map((_, i) => (
                <SkeletonTile key={i} />
              ))}
            </div>
          </section>

          <aside className="w-[400px] bg-white border-l border-outline-variant flex flex-col">
            <div className="p-6 border-b border-outline-variant">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-section-title text-section-title text-on-surface">
                  Current Order
                </h3>
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-xs font-bold text-on-secondary-container">
                  #1245
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="h-full flex flex-col items-center justify-center text-on-surface-variant opacity-50 space-y-4">
                <MaterialIcon name="shopping_cart" className="text-6xl" />
                <p className="font-body-main text-body-main">Cart is empty</p>
              </div>
            </div>

            <div className="p-6 bg-surface-container-low space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant text-sm">Subtotal</span>
                  <div className="skeleton h-5 w-20 rounded" />
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant text-sm">Tax (8%)</span>
                  <div className="skeleton h-5 w-16 rounded" />
                </div>
              </div>
              <div className="pt-4 border-t border-outline-variant flex justify-between items-end">
                <span className="font-bold text-on-surface">Grand Total</span>
                <div className="skeleton h-10 w-32 rounded-lg" />
              </div>
              <button className="w-full h-14 bg-primary-container text-on-primary-container font-extrabold text-lg rounded-2xl shadow-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
                <MaterialIcon name="payments" />
                PAY NOW
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
