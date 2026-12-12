"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useCourseProgress } from "@/lib/progress";
import type { CourseModule } from "@/lib/courses";

interface CourseCurriculumProps {
  course: string;
  modules: CourseModule[];
}

const typeLabel: Record<string, string> = {
  lesson: "Lesson",
  lab: "Lab",
  project: "Project",
  quiz: "Quiz",
};

export default function CourseCurriculum({
  course,
  modules,
}: CourseCurriculumProps) {
  const { isComplete } = useCourseProgress(course);
  const lessons = modules.flatMap((module) => module.lessons);
  const completed = lessons.filter((lesson) => isComplete(lesson.slug)).length;
  const percent =
    lessons.length === 0 ? 0 : Math.round((completed / lessons.length) * 100);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-blue-600">
            Curriculum
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Your learning path
          </h2>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span>{lessons.length} lessons</span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span>{completed} completed</span>
        </div>
      </div>

      <div
        className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Course progress"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-8 space-y-5">
        {modules.map((module, moduleIndex) => (
          <details
            key={module.title}
            open
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 transition hover:bg-slate-50/70 sm:px-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white">
                {String(moduleIndex + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-slate-900">
                  {module.title}
                </span>
                <span className="mt-0.5 block text-sm text-slate-500">
                  {module.summary}
                </span>
              </span>
              <span className="hidden shrink-0 text-xs font-medium text-slate-400 sm:block">
                {module.lessons.length} lessons
              </span>
              <Icon
                name="chevron-down"
                size={18}
                className="shrink-0 text-slate-400 transition group-open:rotate-180"
              />
            </summary>

            <ul className="border-t border-slate-100">
              {module.lessons.map((lesson, lessonIndex) => {
                const done = isComplete(lesson.slug);
                const globalIndex =
                  modules
                    .slice(0, moduleIndex)
                    .reduce((total, item) => total + item.lessons.length, 0) +
                  lessonIndex +
                  1;

                return (
                  <li
                    key={lesson.slug}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <Link
                      href={`/learn/${course}/${lesson.slug}`}
                      className="group/lesson flex items-start gap-4 px-5 py-4 transition hover:bg-blue-50/40 sm:px-6"
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                          done
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-500"
                        }`}
                      >
                        {done ? (
                          <Icon name="check" size={14} />
                        ) : (
                          String(globalIndex).padStart(2, "0")
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="font-medium text-slate-900 transition group-hover/lesson:text-blue-700">
                            {lesson.title}
                          </span>
                          {lesson.free && (
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-emerald-700">
                              Free
                            </span>
                          )}
                          {lesson.type !== "lesson" && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-slate-500">
                              {typeLabel[lesson.type] ?? lesson.type}
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-slate-500">
                          {lesson.summary}
                        </span>
                      </span>

                      <span className="mt-1 flex shrink-0 items-center gap-1 text-xs text-slate-400">
                        <Icon name="clock" size={13} />
                        {lesson.duration}
                      </span>
                      <Icon
                        name="chevron-right"
                        size={16}
                        className="mt-1 hidden shrink-0 text-slate-300 transition group-hover/lesson:translate-x-0.5 group-hover/lesson:text-blue-500 sm:block"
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
