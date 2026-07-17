export default function StatBlock({ value, label, align = "left" }) {
  return (
    <div className={`flex flex-col ${align === "right" ? "items-end text-right" : "items-start text-left"}`}>
      <span className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
        {value}
      </span>
      <span className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-black/50 dark:text-white/50 sm:text-xs">
        {label}
      </span>
    </div>
  );
}
