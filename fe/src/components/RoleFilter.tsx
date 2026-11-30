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
      className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs"
    >
      {FILTER_OPTIONS.map((role) => {
        const isActive = activeRole === role;
        return (
          <button
            key={role}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(role)}
            className={`min-h-[44px] min-w-[48px] cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {role}
          </button>
        );
      })}
    </div>
  );
}
