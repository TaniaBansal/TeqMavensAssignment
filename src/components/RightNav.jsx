import { MessageSquare, FileText, Repeat2 } from "lucide-react";
import NavArc from "@/components/NavArc";

const items = [
  { id: "chat", label: "Messages", Icon: MessageSquare },
  { id: "docs", label: "Reports", Icon: FileText },
  { id: "sync", label: "Sync", Icon: Repeat2 },
];

export default function RightNav() {
  return (
    <nav className="pointer-events-none absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 md:block">
      <div className="relative flex h-[240px] w-[110px] items-center justify-start">
        <NavArc side="right" />
        <ul className="pointer-events-auto relative z-10 flex h-full flex-col items-start justify-between py-1 pl-6">
          {items.map(({ id, label, Icon }) => (
            <li key={id}>
              <button
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-black/5 text-black/60 transition hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10"
              >
                <Icon size={18} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
