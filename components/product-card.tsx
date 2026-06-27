import Image from "next/image";
import { MaterialIcon } from "./material-icon";
import { formatRupiah } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

export function ProductCard({
  item,
  onAdd,
}: {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}) {
  return (
    <div
      className="group cursor-pointer bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-xl transition-all active-scale flex flex-col h-full"
      onClick={() => onAdd(item)}
    >
      <div className="aspect-square relative overflow-hidden bg-surface-container">
        <Image
          alt={item.alt ?? item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          src={item.imageUrl}
        />
        {item.badge && (
          <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-lg font-bold">
            {item.badge}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-menu-name text-menu-name text-on-surface mb-2">
          {item.name}
        </h3>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-price-display text-price-display text-primary">
            {formatRupiah(item.price)}
          </span>
          <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <MaterialIcon name="add" className="text-[20px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
