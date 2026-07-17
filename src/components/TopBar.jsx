import { ArrowLeft, Download, Share2, Check } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function TopBar() {
  return (
    <div className="relative z-20 flex items-start justify-between px-5 pt-5 sm:px-8 sm:pt-6">
      <div className="flex flex-col items-start gap-4 sm:gap-6">
        <div className="flex items-center gap-1.5">
          <svg
            width="18"
            height="12"
            viewBox="0 0 24 16"
            fill="none"
            className="text-brand-red"
          >
            <path
              d="M1 11c2-5 6-8 11-8s9 3 11 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-sm font-extrabold italic tracking-wide">
            NEXT<span className="text-brand-red">CAR</span>
          </span>
        </div>
        <button
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/5 text-black/70 backdrop-blur transition hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
        >
          <ArrowLeft size={16} />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <button
          aria-label="Download"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/5 text-black/70 transition hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
        >
          <Download size={15} />
        </button>
        <button
          aria-label="Share"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/5 text-black/70 transition hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
        >
          <Share2 size={15} />
        </button>
        <button
          aria-label="Confirm"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-red text-white shadow-glowRed transition hover:brightness-110"
        >
          <Check size={16} />
        </button>
      </div>
    </div>
  );
}
