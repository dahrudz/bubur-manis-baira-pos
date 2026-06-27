"use client";

import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";

export default function ErrorPage() {
  return (
    <div className="bg-surface text-on-surface flex h-screen overflow-hidden relative">
      <aside className="hidden md:flex flex-col h-full py-6 bg-surface-container-low border-r border-outline-variant w-64 shrink-0 opacity-50">
        <div className="px-6 mb-8">
          <h1 className="font-store-name text-store-name text-on-surface">
            Station 01
          </h1>
          <p className="font-caption text-caption text-on-surface-variant">
            Active Session
          </p>
        </div>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden bg-background">
        <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant opacity-50">
          <span className="font-store-name text-store-name text-primary">
            Brew &amp; Sip POS
          </span>
        </header>

        <div className="flex-1 p-6 grid grid-cols-12 gap-6 filter blur-sm">
          <div className="col-span-8 grid grid-cols-3 gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl h-48" />
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl h-48" />
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl h-48" />
          </div>
          <div className="col-span-4 bg-surface-container-low border-l border-outline-variant p-6" />
        </div>

        {/* Error dialog overlay */}
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 glass-overlay transition-all duration-300">
          <div className="bg-surface-container-lowest w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-error-container">
            <div className="p-8 flex flex-col items-center text-center">
              <div className="w-32 h-32 mb-6 relative">
                <Image
                  alt="Error state icon"
                  fill
                  className="object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuABswCEGNAfSiMe5GM6sdoZP3F5OZnnLor3NTX7CVpmU8OzaXE1KLTkQpi8P56L8RmE_Kcq4Jv80CNk4XtyZmL0PZPVV6JG6MsEig-FnJjKxbdRXj4kkqSggTZvlnX6fg18rdrvqLoWzlqaDHoWSEeZjyWLov9oIf_sgwMyyDGcJt8tpgbBGdupPlphMXUOY7Cz-l8PLFgcLDNs3NK7N9osEyD3QhUTfiVD1xvTCIs89MQR9hyE2Lu4GaTm88vjOWa-cmW2KaSlxPE_"
                />
              </div>
              <h2 className="font-store-name text-2xl text-error font-bold mb-3 tracking-tight">
                Transaction Failed
              </h2>
              <p className="font-body-main text-on-surface-variant text-center max-w-[280px] mb-8">
                Payment Error: Insufficient balance or system timeout.
              </p>
              <div className="w-full flex flex-col gap-3">
                <button className="w-full h-14 bg-error text-on-error rounded-2xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2">
                  <MaterialIcon name="refresh" />
                  Try Again
                </button>
                <Link
                  href="/"
                  className="w-full h-14 bg-surface-container-high text-on-surface-variant rounded-2xl font-semibold hover:bg-surface-container-highest active:scale-95 transition-transform flex items-center justify-center"
                >
                  Cancel
                </Link>
              </div>
            </div>
            <div className="bg-error-container/20 py-4 px-6 border-t border-error-container/30">
              <div className="flex items-center gap-2 text-on-error-container">
                <MaterialIcon name="info" className="text-[20px]" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  Error Code: E-402-TIMEOUT
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
