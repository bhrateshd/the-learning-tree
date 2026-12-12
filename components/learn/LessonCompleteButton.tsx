"use client";

import Icon from "@/components/Icon";
import { useCourseProgress } from "@/lib/progress";

interface LessonCompleteButtonProps {
  course: string;
  lesson: string;
}

export default function LessonCompleteButton({
  course,
  lesson,
}: LessonCompleteButtonProps) {
  const { isComplete, toggle } = useCourseProgress(course);
  const done = isComplete(lesson);

  return (
    <button
      type="button"
      onClick={() => toggle(lesson)}
      aria-pressed={done}
      className={`inline-flex items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
        done
          ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          : "border-slate-300 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
      }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full ${
          done ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
        }`}
      >
        <Icon name="check" size={14} />
      </span>
      {done ? "Lesson completed" : "Mark lesson complete"}
    </button>
  );
}
