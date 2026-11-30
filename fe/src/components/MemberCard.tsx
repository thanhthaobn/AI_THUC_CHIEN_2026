import { ChevronRight } from "lucide-react";
import { Role, TeamMember } from "@/lib/schemas";

const ROLE_STYLES: Record<
  Role,
  { badge: string; accentBar: string; ring: string; borderGlow: string }
> = {
  PM: {
    badge: "bg-purple-950/70 text-purple-300 border-purple-500/40",
    accentBar: "from-purple-500 via-indigo-500 to-cyan-500",
    ring: "ring-purple-400/40",
    borderGlow: "group-hover:border-purple-400/50",
  },
  BA: {
    badge: "bg-amber-950/70 text-amber-300 border-amber-500/40",
    accentBar: "from-amber-500 via-orange-500 to-yellow-500",
    ring: "ring-amber-400/40",
    borderGlow: "group-hover:border-amber-400/50",
  },
  FE: {
    badge: "bg-sky-950/70 text-sky-300 border-sky-500/40",
    accentBar: "from-cyan-400 via-sky-500 to-indigo-500",
    ring: "ring-sky-400/40",
    borderGlow: "group-hover:border-sky-400/50",
  },
  BE: {
    badge: "bg-emerald-950/70 text-emerald-300 border-emerald-500/40",
    accentBar: "from-emerald-400 via-teal-500 to-cyan-500",
    ring: "ring-emerald-400/40",
    borderGlow: "group-hover:border-emerald-400/50",
  },
};

interface MemberCardProps {
  member: TeamMember;
  onSelect: (member: TeamMember) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  const style = ROLE_STYLES[member.role];

  return (
    <article
      onClick={() => onSelect(member)}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10 ${style.borderGlow}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.accentBar}`}
      />

      <div>
        <div className="flex items-start justify-between gap-4 pt-1">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            className={`h-14 w-14 rounded-full bg-slate-800 object-cover ring-2 ${style.ring} ring-offset-2 ring-offset-slate-900`}
          />
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide shadow-xs ${style.badge}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-bold text-white transition group-hover:text-cyan-300">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-cyan-400/90">
          {member.roleTitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-3">
          {member.shortBio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {member.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-800/60 px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {skill}
            </span>
          ))}
          {member.skills.length > 3 && (
            <span className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-800/30 px-2 py-1 text-xs text-slate-400">
              +{member.skills.length - 3}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
        <span className="text-xs font-medium text-slate-400">
          {member.roleTitle}
        </span>
        <button
          type="button"
          tabIndex={-1}
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-cyan-400 transition group-hover:text-cyan-300"
        >
          <span>Xem chi tiết</span>
          <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
