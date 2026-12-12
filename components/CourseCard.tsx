import Link from "next/link";
import Icon from "@/components/Icon";
import { courseLessons, type Course } from "@/lib/courses";

interface CourseCardProps {
  course: Course;
  className?: string;
}

export default function CourseCard({ course, className = "" }: CourseCardProps) {
  const lessons = courseLessons(course).length;

  return (
    <Link
      href={`/learn/${course.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_60px_-24px_rgba(15,23,42,0.25)] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${course.color.gradient} opacity-0 transition group-hover:opacity-100`}
      />

      <div className="flex items-start justify-between gap-4">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${course.color.bg} ${course.color.text} ring-1 ${course.color.ring}`}
        >
          <Icon name={course.icon} size={21} />
        </span>
        <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-wide text-slate-500">
          {course.level}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 transition group-hover:text-blue-700">
        {course.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
        {course.tagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {course.tools.slice(0, 3).map((tool) => (
          <span
            key={tool}
            className="rounded-md bg-slate-50 px-2 py-1 text-[0.65rem] font-medium text-slate-500 ring-1 ring-slate-200/70"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <Icon name="book" size={14} />
            {lessons} lessons
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="clock" size={14} />
            {course.duration.split("·")[1]?.trim() ?? "2h"}
          </span>
        </span>
        <span className="flex items-center gap-1 font-semibold text-blue-600">
          Explore
          <Icon
            name="arrow-right"
            size={14}
            className="transition group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
