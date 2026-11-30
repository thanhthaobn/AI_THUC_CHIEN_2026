import { Role } from "@/lib/schemas";

export type FilterOption = "All" | Role;

const FILTER_OPTIONS: FilterOption[] = ["All", "PM", "BA", "FE", "BE"];

interface RoleFilterProps {
  activeRole: FilterOption;
  onSelectRole: (role: FilterOption) => void;
}

export function RoleFilter({ activeRole, onSelectRole }: RoleFilterProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-1.5 shadow-xl backdrop-blur-md"
    >
      {FILTER_OPTIONS.map((role) => {
        const isActive = activeRole === role;
        return (
          <button
            key={role}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(role)}
            className={`min-h-[44px] min-w-[52px] cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold tracking-wide transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              isActive
                ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20"
                : "text-slate-400 hover:bg-slate-800/80 hover:text-slate-200"
            }`}
          >
            {role}
          </button>
        );
      })}
    </div>
  );
}
