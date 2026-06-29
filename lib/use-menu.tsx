"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import type { MenuItem } from "./types";

export function useMenu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchMenu() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("menu")
        .select("*")
        .eq("is_active", true)
        .order("category", { ascending: true })
        .order("name", { ascending: true });

      if (!mounted) return;

      if (error) {
        setError(error.message);
        setItems([]);
        setLoading(false);
        return;
      }

      const mapped: MenuItem[] = (data || []).map((row: any) => ({
        id: String(row.id),
        name: row.name,
        price: Number(row.price ?? row.price_int ?? 0),
        imageUrl: row.image_url ?? row.imageUrl ?? row.image ?? "",
        alt: row.alt ?? row.description ?? undefined,
        badge: row.badge ?? undefined,
      }));

      setItems(mapped);
      setLoading(false);
    }

    fetchMenu();

    return () => {
      mounted = false;
    };
  }, []);

  return { items, loading, error } as const;
}
