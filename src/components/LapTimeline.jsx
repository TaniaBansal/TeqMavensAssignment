import { useState } from "react";

const laps = [
  { id: 1, name: "LAP 01", zone: "Speed Zone", x: 60, y: 102 },
  { id: 2, name: "LAP 02", zone: "Acceleration Zone", x: 324, y: 112 },
  { id: 3, name: "LAP 03", zone: "Technical Section", x: 600, y: 88 },
  { id: 4, name: "LAP 04", zone: "High Speed Zone", x: 876, y: 104 },
  { id: 5, name: "LAP 05", zone: "Final Corner", x: 1140, y: 54 },
];

function buildPath(points) {
  return points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = points[i - 1];
      const midX = (prev.x + p.x) / 2;
      return `C ${midX} ${prev.y}, ${midX} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(" ");
}

export default function LapTimeline() {
  const [active, setActive] = useState(3);
  const path = buildPath(laps);

  return (
    <section className="relative z-10 mt-4 w-full pb-4 sm:mt-6 sm:pb-6">
      <div className="no-scrollbar overflow-x-auto">
        {/* Padding lives on this OUTER wrapper only. The inner "track" div
            below is unpadded, so the svg (normal flow) and the dot overlay
            (absolute, inset-0) measure the exact same box and their
            coordinates stay perfectly in sync. */}
        <div className="mx-auto min-w-[720px] max-w-6xl px-6 sm:min-w-0 sm:px-10">
          <div className="relative">
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="block h-[90px] w-full sm:h-[110px]"
            >
              <path
                d={path}
                fill="none"
                stroke="#e8262c"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                opacity="0.75"
              />
            </svg>

            <div className="pointer-events-none absolute inset-0">
              {laps.map((lap) => {
                const isActive = active === lap.id;
                return (
                  <button
                    key={lap.id}
                    onClick={() => setActive(lap.id)}
                    className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${(lap.x / 1200) * 100}%`,
                      top: `${(lap.y / 140) * 100}%`,
                    }}
                  >
                    <span
                      className={`block rounded-full transition ${
                        isActive
                          ? "h-4 w-4 border-2 border-brand-red bg-brand-red shadow-glowRed"
                          : "h-2.5 w-2.5 border border-black/20 bg-black/10 dark:border-white/30 dark:bg-white/20"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex justify-between sm:mt-6">
            {laps.map((lap) => {
              const isActive = active === lap.id;
              return (
                <div key={lap.id} className="flex flex-1 flex-col items-center text-center">
                  <span
                    className={`text-xs tracking-wide sm:text-sm ${
                      isActive
                        ? "font-bold text-black dark:text-white"
                        : "font-medium text-black/40 dark:text-white/40"
                    }`}
                  >
                    {lap.name}
                  </span>
                  <span
                    className={`mt-1 text-[10px] sm:text-xs ${
                      isActive
                        ? "text-black/60 dark:text-white/60"
                        : "text-black/30 dark:text-white/30"
                    }`}
                  >
                    {lap.zone}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
