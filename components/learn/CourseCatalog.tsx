"use client";

import { useMemo, useState } from "react";
import CourseCard from "@/components/CourseCard";
import Icon from "@/components/Icon";
import type { Course, CourseLevel } from "@/lib/courses";

interface CourseCatalogProps {
  courses: Course[];
  categories: string[];
  levels: CourseLevel[];
}

export default function CourseCatalog({
  courses,
  categories,
  levels,
}: CourseCatalogProps) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<CourseLevel | "All">("All");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesSearch =
        search.length === 0 ||
        [course.name, course.shortName, course.tagline, course.category, ...course.tools]
          .join(" ")
          .toLowerCase()
          .includes(search);
      const matchesLevel = level === "All" || course.level === level;
      const matchesCategory = category === "All" || course.category === category;
      return matchesSearch && matchesLevel && matchesCategory;
    });
  }, [courses, query, level, category]);

  const hasFilters = query !== "" || level !== "All" || category !== "All";

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Icon
              name="search"
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses, tools or topics…"
              aria-label="Search courses"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400">Level</span>
            {(["All", ...levels] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLevel(item)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  level === item
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => setCategory("All")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              category === "All"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All topics
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                category === item
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {item}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLevel("All");
                setCategory("All");
              }}
              className="ml-auto text-xs font-semibold text-slate-500 underline-offset-4 hover:text-slate-900 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "path" : "paths"}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-16 text-center">
          <Icon
            name="search"
            size={28}
            className="mx-auto text-slate-300"
          />
          <p className="mt-3 font-semibold text-slate-700">No paths found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different search term, level or topic.
          </p>
        </div>
      )}
    </div>
  );
}
