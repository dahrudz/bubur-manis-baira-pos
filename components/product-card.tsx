import Image from "next/image";
import { MaterialIcon } from "./material-icon";
import { formatRupiah } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

export function ProductCard({
  item,
  onAdd,
  selectedCount = 0,
}: {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  selectedCount?: number;
}) {
  const isSelected = selectedCount > 0;

  return (
    <button
      type="button"
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 active:scale-[0.98] ${
        isSelected
          ? "border-primary/50 bg-primary/5 shadow-sm ring-2 ring-primary/10"
          : "border-outline-variant bg-surface-container-lowest hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
      }`}
      onClick={() => onAdd(item)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
        <Image
          alt={item.alt ?? item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          src={item.imageUrl}
        />
        {item.badge && (
          <div className="absolute right-2 top-2 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
            {item.badge}
          </div>
        )}
        {isSelected && (
          <div className="absolute left-2 top-2 rounded-full bg-surface-container-lowest/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-sm">
            {selectedCount} in order
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <h3 className="mb-2 font-menu-name text-menu-name text-on-surface">
          {item.name}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="font-price-display text-price-display text-primary">
            {formatRupiah(item.price)}
          </span>
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              isSelected
                ? "border-primary bg-primary text-white"
                : "border-primary/20 bg-primary-container text-on-primary-container"
            }`}
          >
            <MaterialIcon name="add" className="text-[18px]" />
          </div>
        </div>
      </div>
    </button>
  );
}
