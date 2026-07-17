// A partial (open) dashed circular arc used behind the left/right nav icon
// clusters. viewBox is sized to match the icon container exactly (110x240)
// so the arc's anchor points line up precisely with the icon column,
// instead of relying on independent scaling.
export default function NavArc({ side = "left" }) {
  // Icon column geometry (see LeftNav.jsx / RightNav.jsx):
  // - vertical: first icon center y=26, last icon center y=214
  // - horizontal: icon center x=64 (left nav) or x=46 (right nav)
  const path =
    side === "left"
      ? "M 64 26 C 19 54, 19 186, 64 214"
      : "M 46 26 C 91 54, 91 186, 46 214";

  return (
    <svg
      viewBox="0 0 110 240"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d={path}
        fill="none"
        className="stroke-black/15 dark:stroke-white/20"
        strokeWidth="1.5"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />
    </svg>
  );
}
