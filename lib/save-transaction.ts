import { supabase } from "./supabase";
import type { MenuItem } from "./types";

function formatTransactionNumber(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `TRX-${y}${m}${d}-${hh}${mm}${ss}`;
}

export async function saveTransaction(params: {
  lines: { item: MenuItem; quantity: number }[];
  subtotal: number;
  tax: number;
  total: number;
  cashReceived: number;
  change: number;
}) {
  const { lines, subtotal, tax, total, cashReceived, change } = params;

  if (!lines || lines.length === 0) {
    throw new Error("Cart is empty");
  }

  const transaction_number = formatTransactionNumber();

  // Insert transaction row
  const { data: trxData, error: trxError } = await supabase
    .from("transactions")
    .insert([
      {
        transaction_number,
        subtotal,
        tax,
        total,
        payment_method: "cash",
        cash_received: cashReceived,
        change_amount: change,
      },
    ])
    .select("id")
    .single();

  if (trxError || !trxData || !trxData.id) {
    throw new Error(trxError?.message ?? "Failed to create transaction");
  }

  const transaction_id = trxData.id;

  const items = lines.map((line) => ({
    transaction_id,
    menu_id: line.item.id,
    menu_name: line.item.name,
    unit_price: line.item.price,
    quantity: line.quantity,
    subtotal: line.item.price * line.quantity,
  }));

  const { error: itemsError } = await supabase.from("transaction_items").insert(items);

  if (itemsError) {
    // Attempt to rollback by deleting the transaction row? For MVP, surface error.
    throw new Error(itemsError.message || "Failed to insert transaction items");
  }

  return { transaction_id, transaction_number };
}
