import StatBlock from "@/components/StatBlock";
import CarPortrait from "@/components/CarPortrait";

const leftStats = [
  { value: "352", label: "Top Speed" },
  { value: "620", label: "Power (HP)" },
  { value: "780", label: "Torque" },
];

const rightStats = [
  { value: "3.2 Sec", label: "0–100 KM/H" },
  { value: "2,450 KM", label: "Oil Change" },
  { value: "520 KM", label: "Range" },
];

export default function Hero() {
  return (
    <section className="relative z-10 flex flex-col items-center px-6 pt-2 text-center sm:pt-4">
      <div className="orbit-field top-[40px]">
        <span className="orbit-1" />
        <span className="orbit-2" />
        <span className="orbit-3" />
      </div>

      <h1 className="font-display relative z-10 text-2xl font-black italic leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
        ENGINEERED FOR <span className="text-brand-red">PASSION</span>
      </h1>

      <div className="relative z-10 mt-2 flex flex-col items-center gap-2 sm:mt-3">
        <p className="text-xs font-medium tracking-[0.2em] text-black/60 dark:text-white/60 sm:text-sm">
          PRECISION. POWER. PERFORMANCE.
        </p>
        <span className="h-[3px] w-8 rounded-full bg-brand-red" />
      </div>

      <div className="relative z-10 mt-6 flex w-full max-w-3xl items-center justify-center gap-4 sm:mt-8 sm:gap-8 md:gap-14">
        <div className="hidden flex-col gap-6 sm:flex">
          {leftStats.map((s) => (
            <StatBlock key={s.label} value={s.value} label={s.label} align="right" />
          ))}
        </div>

        <div className="h-36 w-36 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/10 sm:h-44 sm:w-44 md:h-52 md:w-52">
          <CarPortrait />
        </div>

        <div className="hidden flex-col gap-6 sm:flex">
          {rightStats.map((s) => (
            <StatBlock key={s.label} value={s.value} label={s.label} align="left" />
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-6 grid w-full max-w-sm grid-cols-2 gap-x-6 gap-y-4 sm:hidden">
        {[...leftStats, ...rightStats].map((s) => (
          <StatBlock key={s.label} value={s.value} label={s.label} align="left" />
        ))}
      </div>
    </section>
  );
}
