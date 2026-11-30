import { ChevronRight } from "lucide-react";
import { Role, TeamMember } from "@/lib/schemas";

const ROLE_BADGE_STYLES: Record<Role, string> = {
  PM: "bg-amber-100 text-amber-800 border-amber-200",
  BA: "bg-emerald-100 text-emerald-800 border-emerald-200",
  FE: "bg-sky-100 text-sky-800 border-sky-200",
  BE: "bg-violet-100 text-violet-800 border-violet-200",
};

interface MemberCardProps {
  member: TeamMember;
  onSelect: (member: TeamMember) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article
      onClick={() => onSelect(member)}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            className="h-14 w-14 rounded-full border border-slate-200 bg-slate-100 object-cover"
          />
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${ROLE_BADGE_STYLES[member.role]}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-600">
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
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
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
          className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-indigo-600 transition hover:text-indigo-500"
        >
          <span>Xem chi tiết</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
