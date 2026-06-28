import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { BottomNav } from "@/components/bottom-nav";

export default function MobileEmptyPage() {
  return (
    <div className="bg-background text-on-background font-body-main min-h-screen flex flex-col overflow-hidden">
      <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant z-10">
        <span className="font-store-name text-store-name text-primary">
          Brew &amp; Sip POS
        </span>
        <div className="flex items-center gap-2">
          <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
            <MaterialIcon name="schedule" className="text-primary" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
            <MaterialIcon name="account_circle" className="text-primary" />
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center px-container-padding pb-20">
        <div className="max-w-md w-full flex flex-col items-center text-center space-y-8">
          <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float">
            <div className="absolute inset-0 bg-primary-container/10 rounded-full blur-3xl" />
            <Image
              alt="No items selected"
              fill
              className="relative z-10 object-contain"
              src="https://lh3.googleusercontent.com/aida/AP1WRLsraczoGXUQHPCQp7C-m9JhZE30q_hK-aBH9cdKzgtJSCgEiV3nDeg7g7Twsbg8h3bu4j-JPyig3ULNjd3xSGxpHUgR2jWGHPnVrpMh60oV8vtY0LP3Ci7PfVfMVcg-tUjoL6CxPjxLod1f1HCCdmGdBITstpoIzqef_i3_cBjgfLQU-4Lo25gX8SzVPK6JWKuc8uIpncAfcpsVnIhFsbmT_YH_79qq0f1yZBFo7lCwESEsCyfFIQFAyuc"
            />
          </div>

          <div className="space-y-3">
            <h2 className="font-section-title text-section-title text-on-surface">
              No items selected
            </h2>
            <p className="font-body-main text-on-surface-variant max-w-xs mx-auto">
              Your cart is currently empty. Start adding delicious beverages
              from the menu to begin a new order.
            </p>
          </div>

          <div className="w-full pt-4">
            <Link
              href="/mobile"
              className="w-full bg-primary text-on-primary h-[56px] rounded-xl font-menu-name text-menu-name shadow-sm hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <MaterialIcon name="add_shopping_cart" />
              Browse Menu
            </Link>
            <button className="mt-4 w-full h-[56px] border border-outline rounded-xl font-body-main text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-[0.98]">
              View Recent History
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
