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
      className="flex flex-wrap items-center gap-2"
    >
      {FILTER_OPTIONS.map((role) => {
        const isActive = activeRole === role;
        return (
          <button
            key={role}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(role)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600"
            }`}
          >
            {role}
          </button>
        );
      })}
    </div>
  );
}
