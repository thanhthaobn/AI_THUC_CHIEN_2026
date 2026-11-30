import { HeroSection } from "@/components/HeroSection";
import { TeamMembersSection } from "@/components/TeamMembersSection";
import { getTeamInfo } from "@/lib/members-repository";

export default function HomePage() {
  const team = getTeamInfo();

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection
          teamName={team.name}
          slogan={team.slogan}
          description={team.description}
          contactEmail={team.contactEmail}
        />
        <TeamMembersSection />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 {team.name} (PM · BA · FE · BE)</span>
          <a
            href={`mailto:${team.contactEmail}`}
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            {team.contactEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
