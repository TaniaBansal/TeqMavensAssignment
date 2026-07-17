import { useState } from "react";
import { Gauge, Home, Settings } from "lucide-react";
import NavArc from "@/components/NavArc";

const items = [
  { id: "dashboard", label: "Dashboard", Icon: Gauge },
  { id: "home", label: "Home", Icon: Home },
  { id: "settings", label: "Settings", Icon: Settings },
];

export default function LeftNav() {
  const [active, setActive] = useState("dashboard");

  return (
    <nav className="pointer-events-none absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 md:block">
      <div className="relative flex h-[240px] w-[110px] items-center justify-end">
        <NavArc side="left" />
        <ul className="pointer-events-auto relative z-10 flex h-full flex-col items-end justify-between py-1 pr-6">
          {items.map(({ id, label, Icon }) => {
            const isActive = active === id;
            return (
              <li key={id} className="flex items-center gap-3">
                <button
                  onClick={() => setActive(id)}
                  aria-label={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                    isActive
                      ? "border-brand-red bg-brand-red text-white shadow-glowRed"
                      : "border-black/10 bg-black/5 text-black/60 hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10"
                  }`}
                >
                  <Icon size={18} />
                </button>
                {isActive && (
                  <span className="whitespace-nowrap rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-semibold text-black/80 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/90">
                    {label}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
