export default function CarPortrait() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="h-full w-full"
      role="img"
      aria-label="Front view illustration of the NextCar performance vehicle"
    >
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#3a3a3d" />
          <stop offset="100%" stopColor="#0c0c0d" />
        </radialGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4f4f4" />
          <stop offset="100%" stopColor="#a9aaad" />
        </linearGradient>
      </defs>

      <circle cx="120" cy="120" r="120" fill="url(#bgGrad)" />

      <g opacity="0.22" fill="#5a5a5d">
        <rect x="0" y="118" width="240" height="122" />
        <rect x="14" y="40" width="24" height="82" rx="2" />
        <rect x="46" y="62" width="16" height="60" rx="2" />
        <rect x="186" y="34" width="28" height="88" rx="2" />
      </g>

      <path
        d="M18 208 C 30 140, 66 96, 120 96 C 174 96, 210 140, 222 208 Z"
        fill="url(#bodyGrad)"
      />

      <path
        d="M120 100 C 108 130, 108 168, 120 200"
        stroke="#8d8e91"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />

      <path
        d="M60 108 C 82 84, 158 84, 180 108 L 166 122 C 138 106, 102 106, 74 122 Z"
        fill="#141416"
      />

      <path
        d="M22 168 C 30 150, 52 140, 70 144 L 64 174 C 50 176, 34 176, 22 168 Z"
        fill="#f7f7f7"
      />
      <path
        d="M218 168 C 210 150, 188 140, 170 144 L 176 174 C 190 176, 206 176, 218 168 Z"
        fill="#f7f7f7"
      />
      <path
        d="M30 160 C 38 150, 52 145, 62 147"
        stroke="#e8262c"
        strokeWidth="2"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M210 160 C 202 150, 188 145, 178 147"
        stroke="#e8262c"
        strokeWidth="2"
        fill="none"
        opacity="0.85"
      />

      <rect x="92" y="160" width="56" height="30" rx="5" fill="#0c0c0d" />
      <rect x="98" y="166" width="44" height="2.6" fill="#e8262c" />
      <rect x="98" y="174" width="44" height="2.6" fill="#e8262c" />
      <rect x="98" y="182" width="44" height="2.6" fill="#e8262c" />

      <circle cx="120" cy="132" r="7" fill="#e8262c" />
      <circle cx="120" cy="132" r="3" fill="#0c0c0d" />

      <rect x="34" y="200" width="172" height="12" rx="5" fill="#0c0c0d" />
      <rect x="34" y="200" width="172" height="3" fill="#e8262c" opacity="0.8" />
    </svg>
  );
}
