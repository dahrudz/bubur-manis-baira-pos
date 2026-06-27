"use client";

import { useEffect, useState } from "react";
import { MaterialIcon } from "./material-icon";

export function TopAppBar({ showSearch = true }: { showSearch?: boolean }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
      );
      setDate(
        now.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      );
    }
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="z-30 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface px-4 md:px-6 dark:bg-background">
      <div className="flex items-center gap-4">
        <h1 className="font-store-name text-[24px] font-semibold leading-none text-primary dark:text-primary-fixed-dim">
          Bubur Manis Baira POS
        </h1>
        <div className="hidden h-8 w-px bg-outline-variant md:block" />
        <div className="hidden flex-col md:flex">
          <span className="font-section-title text-section-title text-on-surface">
            {time}
          </span>
          <span className="font-caption text-caption text-on-surface-variant">
            {date}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {showSearch && (
          <div className="flex h-11 w-56 items-center rounded-full bg-surface-container-high px-3 md:w-72 xl:w-80">
            <MaterialIcon name="search" className="mr-2 text-on-surface-variant" />
            <input
              className="w-full border-none bg-transparent text-body-main focus:ring-0"
              placeholder="Search menu..."
              type="text"
            />
          </div>
        )}
        <button className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-surface-container-high active-scale">
          <MaterialIcon name="schedule" className="text-primary" />
        </button>
        <button className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-surface-container-high active-scale">
          <MaterialIcon name="account_circle" className="text-primary" />
        </button>
      </div>
    </header>
  );
}
