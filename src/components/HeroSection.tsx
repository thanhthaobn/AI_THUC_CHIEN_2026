import { ArrowDown, Mail, Users } from "lucide-react";

interface HeroSectionProps {
  teamName?: string;
  slogan?: string;
  description?: string;
  contactEmail?: string;
}

export function HeroSection({
  teamName = "AI Thực Chiến Team",
  slogan = "Build Fast, Ship Clean — From Idea to Production",
  description = "Đội ngũ 4 thành viên cốt lõi (PM, BA, FE, BE) phối hợp chặt chẽ theo chuẩn SDLC hiện đại, tập trung xây dựng sản phẩm web gọn nhẹ, minh bạch và hiệu quả.",
  contactEmail = "thanhthao725218@gmail.com",
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-200">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>4 Core Roles · PM · BA · FE · BE</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {teamName}
          </h1>

          <p className="mt-3 text-lg font-medium text-indigo-300 sm:text-xl">
            {slogan}
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#team-members"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              <span>Khám phá thành viên</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-400 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Liên hệ hợp tác</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
