import { MaterialIcon } from "./material-icon";

const navItems = [
  { icon: "restaurant_menu", label: "Menu", active: true },
  { icon: "receipt_long", label: "Orders" },
  { icon: "inventory_2", label: "Inventory" },
  { icon: "bar_chart", label: "Reports" },
];

export function SideNav() {
  return (
    <nav className="hidden h-full w-24 flex-col items-center gap-4 border-r border-outline-variant bg-surface-container-low py-5 md:flex">
      <div className="flex w-full flex-col items-center gap-3">
        {navItems.map((item) => (
          <button
            key={item.label}
            title={item.label}
            className={
              item.active
                ? "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container transition-all active-scale"
                : "flex h-12 w-12 items-center justify-center rounded-2xl text-on-surface-variant transition-all hover:bg-surface-container-highest active-scale"
            }
          >
            <MaterialIcon name={item.icon} />
          </button>
        ))}
      </div>
      <div className="mt-auto flex w-full flex-col items-center gap-3">
        <button
          title="Settings"
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-on-surface-variant transition-all hover:bg-surface-container-highest active-scale"
        >
          <MaterialIcon name="settings" />
        </button>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary-container">
          <MaterialIcon name="person" className="text-on-secondary-container" />
        </div>
      </div>
    </nav>
  );
}
