import { MaterialIcon } from "./material-icon";

const navItems = [
  { icon: "restaurant_menu", label: "Menu", active: true },
  { icon: "receipt_long", label: "Orders" },
  { icon: "inventory_2", label: "Inventory" },
  { icon: "bar_chart", label: "Reports" },
];

export function SideNav() {
  return (
    <nav className="hidden md:flex flex-col h-full w-20 bg-surface-container-low border-r border-outline-variant py-6 items-center gap-8">
      <div className="flex flex-col items-center gap-6 w-full">
        {navItems.map((item) => (
          <button
            key={item.label}
            title={item.label}
            className={
              item.active
                ? "w-12 h-12 flex items-center justify-center bg-primary-container text-on-primary-container rounded-xl transition-all active-scale"
                : "w-12 h-12 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest rounded-xl transition-all active-scale"
            }
          >
            <MaterialIcon name={item.icon} />
          </button>
        ))}
      </div>
      <div className="mt-auto flex flex-col items-center gap-6 w-full">
        <button
          title="Settings"
          className="w-12 h-12 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest rounded-xl transition-all active-scale"
        >
          <MaterialIcon name="settings" />
        </button>
        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
          <MaterialIcon name="person" className="text-on-secondary-container" />
        </div>
      </div>
    </nav>
  );
}
