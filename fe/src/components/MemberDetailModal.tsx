"use client";

import { useEffect } from "react";
import { Briefcase, ExternalLink, FolderGit2, Mail, Sparkles, X } from "lucide-react";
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
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl text-slate-100"
      >
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 p-6 text-white sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                className="h-16 w-16 rounded-full border-2 border-cyan-400/50 bg-slate-800 object-cover"
              />
              <div>
                <span className="inline-flex items-center rounded-full bg-cyan-500/20 px-3 py-0.5 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/30">
                  {member.role}
                </span>
                <h2
                  id="member-modal-title"
                  className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
                >
                  {member.name}
                </h2>
                <p className="text-sm font-medium text-cyan-300">
                  {member.roleTitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Đóng"
              onClick={onClose}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {member.shortBio}
          </p>

          <div>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Briefcase className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Kinh nghiệm</span>
            </h3>
            <p className="mt-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
              {member.experience}
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <FolderGit2 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>Dự án tiêu biểu</span>
            </h3>
            <ul className="mt-3 space-y-3">
              {member.featuredProjects.map((project) => (
                <li
                  key={project.name}
                  className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      {project.name}
                    </span>
                    <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-300">
                      {project.role}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Sparkles className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>Kỹ năng nổi bật</span>
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-xl border border-slate-700/70 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Liên hệ & Hồ sơ
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
              {member.contactLinks.email && (
                <a
                  href={`mailto:${member.contactLinks.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              )}
              {member.contactLinks.github && (
                <a
                  href={member.contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
