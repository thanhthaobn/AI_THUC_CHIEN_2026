import { ArrowDown, CheckCircle2, Layers, Mail, Sparkles, Users } from "lucide-react";

interface HeroSectionProps {
  teamName?: string;
  slogan?: string;
  description?: string;
  contactEmail?: string;
}

const HIGHLIGHTS = [
  { label: "Vai trò cốt lõi", value: "PM · BA · FE · BE" },
  { label: "Kiến trúc", value: "Typed API + Zod" },
  { label: "Chất lượng", value: "Unit & E2E Verified" },
  { label: "Quy trình", value: "Flow-First SDLC" },
];

export function HeroSection({
  teamName = "AI Thực Chiến Team",
  slogan = "Build Fast, Ship Clean — From Idea to Production",
  description = "Đội ngũ 4 thành viên cốt lõi (PM, BA, FE, BE) phối hợp chặt chẽ theo chuẩn SDLC hiện đại, tập trung xây dựng sản phẩm web gọn nhẹ, minh bạch và hiệu quả.",
  contactEmail = "thanhthao725218@gmail.com",
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Subtle Aurora Mesh Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl"
      />

      {/* Glassmorphic Top Navigation */}
      <header className="relative z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">
              {teamName}
            </span>
          </div>

          <nav aria-label="Điều hướng chính" className="flex items-center gap-3 sm:gap-5">
            <a
              href="#team-members"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Thành viên
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-white/10 px-3.5 py-2 text-sm font-medium text-white ring-1 ring-white/15 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Liên hệ
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-4 py-1.5 text-xs font-semibold text-indigo-200 shadow-xs">
            <Users className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
            <span>4 Core Roles · PM · BA · FE · BE</span>
          </div>

          <h1 className="bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
            {teamName}
          </h1>

          <p className="mt-4 flex items-center gap-2 text-lg font-medium text-indigo-300 sm:text-xl">
            <Sparkles className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
            <span>{slogan}</span>
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#team-members"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>Khám phá thành viên</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-xs transition duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Liên hệ hợp tác</span>
            </a>
          </div>
        </div>

        {/* Pro Max Trust & Capability Strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
