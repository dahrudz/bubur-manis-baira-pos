import { MaterialIcon } from "./material-icon";

const items = [
  { icon: "shopping_cart", label: "Current order" },
  { icon: "history", label: "History" },
  { icon: "notifications", label: "Alerts" },
  { icon: "sync", label: "Sync" },
];

export function BottomNav({ active = "Current order" }: { active?: string }) {
  return (
    <nav className="flex md:hidden justify-around items-center h-touch-target-min w-full bg-surface fixed bottom-0 left-0 z-50 shadow-lg border-t border-outline-variant">
      {items.map((item) => {
        const isActive = item.label === active;
        return (
          <button
            key={item.label}
            className={
              isActive
                ? "flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-6 py-1 transition-all active-scale"
                : "flex flex-col items-center justify-center text-on-secondary-container opacity-70 transition-all active-scale"
            }
          >
            <MaterialIcon name={item.icon} filled={isActive} />
            <span className="font-caption text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
