"use client";

import { createContext, useContext } from "react";
import { useCart } from "./use-cart";
import type { CartLine, MenuItem } from "./types";

interface MobileCartContextValue {
  lines: CartLine[];
  addToCart: (item: MenuItem) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  totalItems: number;
  subtotal: number;
}

const MobileCartContext = createContext<MobileCartContextValue | null>(null);

export function MobileCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { lines, addToCart, increment, decrement, remove, clear } = useCart([]);

  const totalItems = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce(
    (sum, line) => sum + line.item.price * line.quantity,
    0
  );

  return (
    <MobileCartContext.Provider
      value={{
        lines,
        addToCart,
        increment,
        decrement,
        remove,
        clear,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </MobileCartContext.Provider>
  );
}

export function useMobileCart() {
  const context = useContext(MobileCartContext);
  if (!context) {
    throw new Error("useMobileCart must be used inside MobileCartProvider");
  }
  return context;
}
