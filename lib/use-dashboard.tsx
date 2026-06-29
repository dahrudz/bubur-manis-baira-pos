"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";

interface DashboardTransaction {
  id: string;
  transaction_number: string;
  total: number;
  payment_method: string;
  created_at: string;
}

interface BestSellingMenu {
  menuName: string;
  quantity: number;
}

interface DashboardState {
  loading: boolean;
  error: string | null;
  totalRevenue: number;
  transactionCount: number;
  averageOrderValue: number;
  bestSellingMenu: BestSellingMenu | null;
  recentTransactions: DashboardTransaction[];
}

export function useDashboard() {
  const [state, setState] = useState<DashboardState>({
    loading: true,
    error: null,
    totalRevenue: 0,
    transactionCount: 0,
    averageOrderValue: 0,
    bestSellingMenu: null,
    recentTransactions: [],
  });

  useEffect(() => {
    let active = true;

    async function fetchDashboard() {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfTomorrow = new Date(startOfToday);
      startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

      const startISO = startOfToday.toISOString();
      const endISO = startOfTomorrow.toISOString();

      const { data: transactions, error: transactionsError } = await supabase
        .from("transactions")
        .select("id,transaction_number,total,payment_method,created_at")
        .gte("created_at", startISO)
        .lt("created_at", endISO)
        .order("created_at", { ascending: false });

      if (!active) return;

      if (transactionsError) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: transactionsError.message,
        }));
        return;
      }

      const ids = (transactions || []).map((trx) => trx.id);

      const { data: items, error: itemsError } = ids.length
        ? await supabase
            .from("transaction_items")
            .select("transaction_id,menu_name,quantity")
            .in("transaction_id", ids)
        : { data: [], error: null };

      if (!active) return;

      if (itemsError) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: itemsError.message,
        }));
        return;
      }

      const totalRevenue = (transactions || []).reduce(
        (sum, trx) => sum + Number(trx.total ?? 0),
        0
      );
      const transactionCount = (transactions || []).length;
      const averageOrderValue = transactionCount
        ? Math.round(totalRevenue / transactionCount)
        : 0;

      const menuMap = new Map<string, number>();
      (items || []).forEach((item) => {
        const menuName = item.menu_name ?? "Unknown";
        const quantity = Number(item.quantity ?? 0);
        menuMap.set(menuName, (menuMap.get(menuName) ?? 0) + quantity);
      });

      const bestSellingMenu = Array.from(menuMap.entries()).reduce(
        (best, [menuName, quantity]) => {
          if (!best || quantity > best.quantity) {
            return { menuName, quantity };
          }
          return best;
        },
        null as BestSellingMenu | null
      );

      setState({
        loading: false,
        error: null,
        totalRevenue,
        transactionCount,
        averageOrderValue,
        bestSellingMenu,
        recentTransactions: transactions || [],
      });
    }

    fetchDashboard();

    return () => {
      active = false;
    };
  }, []);

  return state;
}
