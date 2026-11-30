"use client";

import { useEffect } from "react";
import { Briefcase, ExternalLink, FolderGit2, Mail, X } from "lucide-react";
import { TeamMember } from "@/lib/schemas";

interface MemberDetailModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export function MemberDetailModal({ member, onClose }: MemberDetailModalProps) {
  useEffect(() => {
    if (!member) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [member, onClose]);

  if (!member) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                className="h-16 w-16 rounded-full border-2 border-indigo-400/50 bg-slate-800 object-cover"
              />
              <div>
                <span className="inline-flex items-center rounded-full bg-indigo-500/20 px-3 py-0.5 text-xs font-bold text-indigo-200 ring-1 ring-indigo-400/30">
                  {member.role}
                </span>
                <h2
                  id="member-modal-title"
                  className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
                >
                  {member.name}
                </h2>
                <p className="text-sm font-medium text-indigo-300">
                  {member.roleTitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Đóng"
              onClick={onClose}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {member.shortBio}
          </p>

          <div className="mt-6">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
              <Briefcase className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>Kinh nghiệm</span>
            </h3>
            <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {member.experience}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
              <FolderGit2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>Dự án tiêu biểu</span>
            </h3>
            <ul className="mt-3 space-y-3">
              {member.featuredProjects.map((project) => (
                <li
                  key={project.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      {project.name}
                    </span>
                    <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {project.role}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Kỹ năng nổi bật
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Liên hệ & Hồ sơ
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
              {member.contactLinks.email && (
                <a
                  href={`mailto:${member.contactLinks.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              )}
              {member.contactLinks.linkedin && (
                <a
                  href={member.contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              )}
              {member.contactLinks.github && (
                <a
                  href={member.contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
