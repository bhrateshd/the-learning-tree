"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useCourseProgress } from "@/lib/progress";

interface CourseProgressProps {
  course: string;
  lessons: { slug: string; title: string; href: string }[];
}

export default function CourseProgress({
  course,
  lessons,
}: CourseProgressProps) {
  const { completed } = useCourseProgress(course);
  const done = lessons.filter((lesson) => completed.includes(lesson.slug));
  const percent =
    lessons.length === 0 ? 0 : Math.round((done.length / lessons.length) * 100);
  const next = lessons.find((lesson) => !completed.includes(lesson.slug));

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">Your progress</span>
        <span className="font-mono text-xs font-semibold text-slate-500">
          {done.length} / {lessons.length}
        </span>
      </div>
      <div
        className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100"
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
      <div className="mt-4">
        {next ? (
          <Link
            href={next.href}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {done.length === 0 ? "Start course" : "Continue learning"}
            <Icon name="arrow-right" size={15} />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800">
            <Icon name="check-circle" size={16} />
            Course complete
          </span>
        )}
      </div>
    </div>
  );
}
