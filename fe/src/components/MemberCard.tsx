import { ChevronRight } from "lucide-react";
import { Role, TeamMember } from "@/lib/schemas";

const ROLE_STYLES: Record<
  Role,
  { badge: string; accentBar: string; ring: string }
> = {
  PM: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    accentBar: "from-amber-400 to-orange-500",
    ring: "ring-amber-200",
  },
  BA: {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    accentBar: "from-emerald-400 to-teal-500",
    ring: "ring-emerald-200",
  },
  FE: {
    badge: "bg-sky-50 text-sky-800 border-sky-200",
    accentBar: "from-sky-400 to-indigo-500",
    ring: "ring-sky-200",
  },
  BE: {
    badge: "bg-violet-50 text-violet-800 border-violet-200",
    accentBar: "from-violet-400 to-purple-500",
    ring: "ring-violet-200",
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
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10"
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
            className={`h-14 w-14 rounded-full bg-slate-100 object-cover ring-2 ${style.ring} ring-offset-2`}
          />
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${style.badge}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-bold text-slate-900 transition group-hover:text-indigo-600">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-indigo-600">
          {member.roleTitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(member);
          }}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span>Xem chi tiết</span>
          <ChevronRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
