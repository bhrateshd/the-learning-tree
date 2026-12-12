"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { courseLessons, courses } from "@/lib/courses";
import { readProgress, type ProgressMap } from "@/lib/progress";

export default function DashboardProgress() {
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    const sync = () => setProgress(readProgress());
    sync();
    window.addEventListener("tlt-progress-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("tlt-progress-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const started = courses.filter(
    (course) => (progress[course.slug]?.length ?? 0) > 0,
  );

  return (
    <section className="mt-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Your progress
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Saved in this browser. No account required.
          </p>
        </div>
        <Link
          href="/learn"
          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Browse paths
        </Link>
      </div>

      {started.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
          <p className="font-medium text-slate-900">Nothing started yet.</p>
          <p className="mt-1">
            Open any lesson and use{" "}
            <span className="font-medium">Mark lesson complete</span> to track
            your place.
          </p>
          <Link
            href="/learn/linux/introduction"
            className="mt-4 inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-700"
          >
            Start with Linux
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {started.map((course) => {
            const lessons = courseLessons(course);
            const done = progress[course.slug]?.length ?? 0;
            const percent = Math.round((done / lessons.length) * 100);
            const next = lessons.find(
              (lesson) => !progress[course.slug]?.includes(lesson.slug),
            );

            return (
              <div
                key={course.slug}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${course.color.bg} ${course.color.text}`}
                    >
                      <Icon name={course.icon} size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {course.shortName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {done} of {lessons.length} lessons
                      </p>
                    </div>
                  </div>
                  <Link
                    href={
                      next
                        ? `/learn/${course.slug}/${next.slug}`
                        : `/learn/${course.slug}`
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {next ? "Continue" : "Review"}
                    <Icon name="arrow-right" size={13} />
                  </Link>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
