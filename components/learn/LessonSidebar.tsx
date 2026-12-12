"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useCourseProgress } from "@/lib/progress";

export interface SidebarLesson {
  slug: string;
  title: string;
  duration: string;
  type: string;
  free?: boolean;
}

export interface SidebarModule {
  title: string;
  lessons: SidebarLesson[];
}

interface LessonSidebarProps {
  course: string;
  courseName: string;
  modules: SidebarModule[];
  currentSlug: string;
}

const typeIcon = {
  lesson: "book",
  lab: "flask",
  project: "rocket",
  quiz: "target",
} as const;

export default function LessonSidebar({
  course,
  courseName,
  modules,
  currentSlug,
}: LessonSidebarProps) {
  const { isComplete } = useCourseProgress(course);
  const allLessons = modules.flatMap((module) => module.lessons);
  const completed = allLessons.filter((lesson) => isComplete(lesson.slug)).length;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <Link
            href={`/learn/${course}`}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            {courseName}
          </Link>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            Course contents
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[0.65rem] font-semibold text-slate-500">
          {completed}/{allLessons.length}
        </span>
      </div>

      <div className="mt-4 space-y-5">
        {modules.map((module, moduleIndex) => (
          <details key={module.title} open>
            <summary className="cursor-pointer list-none text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-400 transition hover:text-slate-600">
              <span className="flex items-center justify-between gap-2">
                <span>
                  {String(moduleIndex + 1).padStart(2, "0")} · {module.title}
                </span>
                <Icon name="chevron-down" size={14} />
              </span>
            </summary>
            <ul className="mt-2 space-y-0.5">
              {module.lessons.map((lesson) => {
                const active = lesson.slug === currentSlug;
                const done = isComplete(lesson.slug);

                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/learn/${course}/${lesson.slug}`}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-[0.82rem] leading-5 transition ${
                        active
                          ? "bg-blue-50 font-semibold text-blue-800"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          done
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : active
                              ? "border-blue-400 text-blue-500"
                              : "border-slate-300 text-transparent"
                        }`}
                      >
                        <Icon name="check" size={10} />
                      </span>
                      <span className="min-w-0 flex-1">{lesson.title}</span>
                      <Icon
                        name={typeIcon[lesson.type as keyof typeof typeIcon] ?? "book"}
                        size={13}
                        className={`mt-0.5 shrink-0 ${
                          active ? "text-blue-500" : "text-slate-300"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
