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
    <header className="bg-surface dark:bg-background border-b border-outline-variant flex justify-between items-center h-20 px-container-padding w-full z-30">
      <div className="flex items-center gap-6">
        <h1 className="font-store-name text-store-name text-primary dark:text-primary-fixed-dim">
          Brew &amp; Sip POS
        </h1>
        <div className="h-8 w-px bg-outline-variant" />
        <div className="flex flex-col">
          <span className="font-section-title text-section-title text-on-surface">
            {time}
          </span>
          <span className="font-caption text-caption text-on-surface-variant">
            {date}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {showSearch && (
          <div className="bg-surface-container-high flex items-center px-4 py-2 rounded-full h-12 w-80">
            <MaterialIcon name="search" className="text-on-surface-variant mr-2" />
            <input
              className="bg-transparent border-none focus:ring-0 w-full text-body-main"
              placeholder="Search menu..."
              type="text"
            />
          </div>
        )}
        <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active-scale">
          <MaterialIcon name="schedule" className="text-primary" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active-scale">
          <MaterialIcon name="account_circle" className="text-primary" />
        </button>
      </div>
    </header>
  );
}
