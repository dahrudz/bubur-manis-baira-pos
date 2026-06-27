"use client";

import { useCallback, useState } from "react";
import type { CartLine, MenuItem } from "./types";

export function useCart(initial: CartLine[] = []) {
  const [lines, setLines] = useState<CartLine[]>(initial);

  const addToCart = useCallback((item: MenuItem) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const increment = useCallback((id: string) => {
    setLines((prev) =>
      prev.map((l) => (l.item.id === id ? { ...l, quantity: l.quantity + 1 } : l))
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setLines((prev) =>
      prev
        .map((l) =>
          l.item.id === id ? { ...l, quantity: Math.max(0, l.quantity - 1) } : l
        )
        .filter((l) => l.quantity > 0)
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.item.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  return { lines, addToCart, increment, decrement, remove, clear };
}
