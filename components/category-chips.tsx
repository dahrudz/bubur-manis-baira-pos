"use client";

import { useState } from "react";
import { categoryChips } from "@/lib/menu-data";

export function CategoryChips() {
  const [active, setActive] = useState(categoryChips[0]);
  return (
    <div className="flex flex-wrap gap-2">
      {categoryChips.map((chip) => (
        <button
          key={chip}
          onClick={() => setActive(chip)}
          className={
            chip === active
              ? "rounded-full bg-secondary px-4 py-2 font-caption text-on-secondary"
              : "rounded-full bg-surface-container-highest px-4 py-2 font-caption text-on-surface-variant"
          }
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
