export interface MenuItem {
  id: string;
  name: string;
  price: number; // in Rupiah
  imageUrl: string;
  alt?: string;
  badge?: string;
}

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

/**
 * A snapshot of a single completed transaction's figures, captured at the
 * moment "Complete Transaction" is pressed. This is what gets handed off
 * to the Success screen — the Success screen must never compute or assume
 * these values itself.
 */
export interface TransactionSnapshot {
  subtotal: number;
  tax: number;
  total: number;
  cashReceived: number;
  change: number;
}
