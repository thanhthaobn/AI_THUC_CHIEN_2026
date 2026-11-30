import { HeroSection } from "@/components/HeroSection";
import { TeamMembersSection } from "@/components/TeamMembersSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <main className="flex-1 overflow-x-hidden">
        <HeroSection />
        <TeamMembersSection />
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-medium text-slate-300">
              © 2026 AI Thực Chiến Team
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-xs text-slate-500">PM · BA · FE · BE Cohort</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500">Liên hệ trực tiếp:</span>
            <a
              href="mailto:thanhthao725218@gmail.com"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-1 font-mono text-sm text-cyan-400 transition hover:bg-slate-900 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              thanhthao725218@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
