import { ThemeProvider } from "@/components/ThemeProvider";
import TopBar from "@/components/TopBar";
import LeftNav from "@/components/LeftNav";
import RightNav from "@/components/RightNav";
import Hero from "@/components/Hero";
import LapTimeline from "@/components/LapTimeline";

export default function App() {
  return (
    <ThemeProvider>
      <main className="relative h-screen w-full overflow-hidden bg-white text-black transition-colors duration-300 dark:bg-brand-darker dark:text-white">
        <div className="pointer-events-none absolute inset-0 z-0 hidden dark:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.06),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(232,38,44,0.18),transparent_60%)]" />
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-between">
          <TopBar />
          <LeftNav />
          <RightNav />
          <div className="flex flex-1 flex-col justify-center overflow-hidden">
            <Hero />
          </div>
          <LapTimeline />
        </div>
      </main>
    </ThemeProvider>
  );
}
