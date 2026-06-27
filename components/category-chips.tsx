"use client";

import { useState } from "react";
import { categoryChips } from "@/lib/menu-data";

export function CategoryChips() {
  const [active, setActive] = useState(categoryChips[0]);
  return (
    <div className="flex gap-2">
      {categoryChips.map((chip) => (
        <button
          key={chip}
          onClick={() => setActive(chip)}
          className={
            chip === active
              ? "px-6 py-2 rounded-full bg-secondary text-on-secondary font-caption"
              : "px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-caption"
          }
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
