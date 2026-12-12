import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import LessonSidebar from "@/components/learn/LessonSidebar";
import LessonToc from "@/components/learn/LessonToc";
import LessonCompleteButton from "@/components/learn/LessonCompleteButton";
import {
  courseLessons,
  courses,
  getCourse,
  getLesson,
  getLessonNeighbours,
  lessonHref,
} from "@/lib/courses";
import { loadLesson } from "@/lib/lesson-registry";

type PageProps = {
  params: Promise<{ course: string; lesson: string }>;
};

export function generateStaticParams() {
  return courses.flatMap((course) =>
    courseLessons(course).map((lesson) => ({
      course: course.slug,
      lesson: lesson.slug,
    })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) return { title: "Lesson not found" };
  const lesson = getLesson(course, lessonSlug);
  if (!lesson) return { title: "Lesson not found" };

  return {
    title: lesson.title,
    description: lesson.summary,
    openGraph: {
      title: `${lesson.title} | ${course.name}`,
      description: lesson.summary,
      type: "article",
    },
  };
}

const typeLabels: Record<string, string> = {
  lesson: "Lesson",
  lab: "Hands-on lab",
  project: "Project",
  quiz: "Quiz",
};

export default async function LessonPage({ params }: PageProps) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();

  const lesson = getLesson(course, lessonSlug);
  if (!lesson) notFound();

  const lessonModule = await loadLesson(courseSlug, lessonSlug);
  if (!lessonModule) notFound();

  const Content = lessonModule.default;
  const { previous, next, index } = getLessonNeighbours(course, lessonSlug);
  const lessons = courseLessons(course);
  const sidebarModules = course.modules.map((item) => ({
    title: item.title,
    lessons: item.lessons.map((itemLesson) => ({
      slug: itemLesson.slug,
      title: itemLesson.title,
      duration: itemLesson.duration,
      type: itemLesson.type,
      free: itemLesson.free,
    })),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title,
    description: lesson.summary,
    learningResourceType: typeLabels[lesson.type] ?? "Lesson",
    educationalLevel: course.level,
    timeRequired: lesson.duration,
    isPartOf: {
      "@type": "Course",
      name: course.name,
    },
    provider: {
      "@type": "Organization",
      name: "The Learning Tree",
    },
  };

  return (
    <>
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-white text-slate-900">
        <div className="border-b border-slate-200">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 text-xs text-slate-500 sm:px-6">
            <Link href="/learn" className="whitespace-nowrap transition hover:text-slate-900">
              Learning paths
            </Link>
            <Icon name="chevron-right" size={13} className="shrink-0 text-slate-300" />
            <Link
              href={`/learn/${course.slug}`}
              className="whitespace-nowrap transition hover:text-slate-900"
            >
              {course.shortName}
            </Link>
            <Icon name="chevron-right" size={13} className="shrink-0 text-slate-300" />
            <span className="truncate font-medium text-slate-800">
              {lesson.title}
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
          <div className="grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_210px]">
            {/* Desktop sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-10 pr-2">
                <Link
                  href={`/learn/${course.slug}`}
                  className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
                >
                  <Icon name="arrow-left" size={13} />
                  Back to course
                </Link>
                <LessonSidebar
                  course={course.slug}
                  courseName={course.name}
                  modules={sidebarModules}
                  currentSlug={lesson.slug}
                />
              </div>
            </aside>

            {/* Article */}
            <div className="min-w-0">
              {/* Mobile course contents */}
              <details className="mb-7 rounded-2xl border border-slate-200 bg-white lg:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-slate-800">
                  <span className="flex items-center gap-2">
                    <Icon name="book" size={16} className="text-blue-600" />
                    Course contents · {lessons.length} lessons
                  </span>
                  <Icon name="chevron-down" size={16} className="text-slate-400" />
                </summary>
                <div className="border-t border-slate-100 px-4 py-4">
                  <LessonSidebar
                    course={course.slug}
                    courseName={course.name}
                    modules={sidebarModules}
                    currentSlug={lesson.slug}
                  />
                </div>
              </details>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border ${course.color.border} ${course.color.bg} px-3 py-1 text-xs font-semibold ${course.color.text}`}
                >
                  <Icon name={course.icon} size={12} />
                  {course.shortName}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {typeLabels[lesson.type] ?? "Lesson"}
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  <Icon name="clock" size={12} />
                  {lesson.duration}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {course.level}
                </span>
                {lesson.free && (
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    Free preview
                  </span>
                )}
              </div>

              <header className="mt-5 border-b border-slate-200 pb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Lesson {String(index + 1).padStart(2, "0")} of{" "}
                  {String(lessons.length).padStart(2, "0")}
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">
                  {lesson.title}
                </h1>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  {lesson.summary}
                </p>
              </header>

              <article
                className="lesson-content mt-8"
                data-lesson-content
              >
                <Content />
              </article>

              {/* Completion */}
              <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Finished this lesson?
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Mark it complete to keep your place in the path.
                    </p>
                  </div>
                  <LessonCompleteButton
                    course={course.slug}
                    lesson={lesson.slug}
                  />
                </div>
              </div>

              {/* Prev / next */}
              <nav
                aria-label="Lesson navigation"
                className="mt-6 grid gap-3 sm:grid-cols-2"
              >
                {previous ? (
                  <Link
                    href={lessonHref(course, previous)}
                    className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <Icon
                      name="arrow-left"
                      size={17}
                      className="shrink-0 text-slate-400 transition group-hover:text-blue-600"
                    />
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                        Previous
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-slate-800">
                        {previous.title}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <Link
                    href={`/learn/${course.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <Icon
                      name="arrow-left"
                      size={17}
                      className="shrink-0 text-slate-400 transition group-hover:text-blue-600"
                    />
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                        Back to
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-slate-800">
                        {course.name}
                      </span>
                    </span>
                  </Link>
                )}

                {next ? (
                  <Link
                    href={lessonHref(course, next)}
                    className="group flex items-center justify-end gap-3 rounded-xl border border-slate-200 p-4 text-right transition hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                        Next
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-slate-800">
                        {next.title}
                      </span>
                    </span>
                    <Icon
                      name="arrow-right"
                      size={17}
                      className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600"
                    />
                  </Link>
                ) : (
                  <Link
                    href={`/learn/${course.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-right transition hover:bg-emerald-50"
                  >
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-wide text-emerald-600">
                        Path complete
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-emerald-900">
                        Back to {course.shortName}
                      </span>
                    </span>
                    <Icon name="check-circle" size={18} className="shrink-0 text-emerald-600" />
                  </Link>
                )}
              </nav>

              <div className="mt-8 rounded-2xl border border-red-100 bg-red-50/50 p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold text-red-900">
                      Prefer to watch?
                    </p>
                    <p className="mt-0.5 text-sm text-red-800/80">
                      Follow the practical walkthrough on The Learning Tree
                      YouTube channel.
                    </p>
                  </div>
                  <a
                    href="https://www.youtube.com/@TheLearning_Tree"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                  >
                    <Icon name="youtube" size={16} />
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* TOC */}
            <aside className="hidden xl:block">
              <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-10">
                <LessonToc />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
