"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, RefreshCw, Sparkles } from "lucide-react";
import { API_BASE_URL } from "@/lib/config";
import { MembersResponseSchema, TeamMember } from "@/lib/schemas";
import { MemberCard } from "./MemberCard";
import { MemberDetailModal } from "./MemberDetailModal";
import { FilterOption, RoleFilter } from "./RoleFilter";

export function TeamMembersSection() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activeRole, setActiveRole] = useState<FilterOption>("All");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadMembers = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/members`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const rawJson: unknown = await response.json();
      const parsed = MembersResponseSchema.parse(rawJson);
      setMembers(parsed.items);
    } catch {
      setErrorMessage(
        "Không thể tải danh sách thành viên lúc này. Vui lòng kiểm tra kết nối Backend."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);

  const filteredMembers =
    activeRole === "All"
      ? members
      : members.filter((member) => member.role === activeRole);

  return (
    <section
      id="team-members"
      className="relative overflow-hidden mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Background soft glow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Đội ngũ chuyên gia thực chiến</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Thành viên & Vai trò
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Mỗi thành viên đảm nhận một mắt xích trọng yếu trong chuỗi phân phối phần mềm chuẩn mực.
          </p>
        </div>

        <RoleFilter activeRole={activeRole} onSelectRole={setActiveRole} />
      </div>

      {isLoading && (
        <div
          aria-label="Đang tải danh sách thành viên"
          className="relative z-10 mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md"
            >
              <div className="h-14 w-14 rounded-full bg-slate-800" />
              <div className="mt-5 h-5 w-2/3 rounded bg-slate-800" />
              <div className="mt-2 h-4 w-1/2 rounded bg-slate-800/80" />
              <div className="mt-5 h-16 w-full rounded bg-slate-800/40" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && errorMessage && (
        <div
          role="alert"
          className="relative z-10 mt-12 flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-950/40 p-8 text-center backdrop-blur-md"
        >
          <AlertCircle className="h-8 w-8 text-rose-400" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-rose-200 sm:text-base">
            {errorMessage}
          </p>
          <button
            type="button"
            onClick={() => void loadMembers()}
            className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-500"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại ngay</span>
          </button>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <div className="relative z-10 mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onSelect={setSelectedMember}
            />
          ))}
        </div>
      )}

      <MemberDetailModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
}
