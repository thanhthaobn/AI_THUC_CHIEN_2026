"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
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
        "Không thể tải danh sách thành viên lúc này. Vui lòng thử lại."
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
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Đội ngũ của chúng tôi
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Chọn vai trò để lọc hoặc nhấn vào từng thành viên để xem hồ sơ chi
            tiết.
          </p>
        </div>

        <RoleFilter activeRole={activeRole} onSelectRole={setActiveRole} />
      </div>

      {isLoading && (
        <div
          aria-label="Đang tải danh sách thành viên"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="h-14 w-14 rounded-full bg-slate-200" />
              <div className="mt-4 h-5 w-2/3 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-1/2 rounded bg-slate-200" />
              <div className="mt-4 h-14 w-full rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && errorMessage && (
        <div
          role="alert"
          className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center"
        >
          <AlertCircle className="h-8 w-8 text-rose-600" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-rose-800 sm:text-base">
            {errorMessage}
          </p>
          <button
            type="button"
            onClick={() => void loadMembers()}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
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
