import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import CourseCard from "@/components/CourseCard";
import CourseCurriculum from "@/components/learn/CourseCurriculum";
import CourseProgress from "@/components/learn/CourseProgress";
import {
  courseLessons,
  courses,
  getCourse,
  lessonHref,
  type Course,
} from "@/lib/courses";

type PageProps = {
  params: Promise<{ course: string }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({ course: course.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { course: slug } = await params;
  const course = getCourse(slug);

  if (!course) return { title: "Course not found" };

  return {
    title: course.name,
    description: course.description,
    openGraph: {
      title: `${course.name} | The Learning Tree`,
      description: course.tagline,
      type: "article",
    },
  };
}

function relatedCourses(course: Course): Course[] {
  const preferred: Record<string, string[]> = {
    linux: ["docker", "git", "devops"],
    docker: ["kubernetes", "cicd", "linux"],
    kubernetes: ["docker", "devops", "terraform"],
    aws: ["terraform", "linux", "kubernetes"],
    terraform: ["aws", "cicd", "kubernetes"],
    git: ["cicd", "linux", "devops"],
    cicd: ["git", "docker", "kubernetes"],
    devops: ["kubernetes", "terraform", "cicd"],
  };

  return (preferred[course.slug] ?? [])
    .map((slug) => courses.find((item) => item.slug === slug))
    .filter((item): item is Course => Boolean(item))
    .slice(0, 3);
}

export default async function CoursePage({ params }: PageProps) {
  const { course: slug } = await params;
  const course = getCourse(slug);

  if (!course) notFound();

  const lessons = courseLessons(course);
  const firstLesson = lessons[0];
  const lessonLinks = lessons.map((lesson) => ({
    slug: lesson.slug,
    title: lesson.title,
    href: lessonHref(course, lesson),
  }));
  const related = relatedCourses(course);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: "The Learning Tree",
    },
    educationalLevel: course.level,
    teaches: course.outcomes,
    numberOfCredits: lessons.length,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: course.duration,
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
        {/* Breadcrumb */}
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6">
            <Link href="/" className="transition hover:text-slate-900">
              Home
            </Link>
            <Icon name="chevron-right" size={13} className="text-slate-300" />
            <Link href="/learn" className="transition hover:text-slate-900">
              Learning paths
            </Link>
            <Icon name="chevron-right" size={13} className="text-slate-300" />
            <span className="font-medium text-slate-800">{course.shortName}</span>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${course.color.gradient} opacity-[0.045]`}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border ${course.color.border} ${course.color.bg} px-3 py-1 text-xs font-semibold ${course.color.text}`}
                  >
                    <Icon name={course.icon} size={13} />
                    {course.category}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                    {course.level}
                  </span>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Free preview lessons
                  </span>
                </div>

                <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl">
                  {course.name}
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                  {course.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-slate-500">
                  {course.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
                  <span className="flex items-center gap-2">
                    <Icon name="book" size={16} className="text-slate-400" />
                    {lessons.length} lessons
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="clock" size={16} className="text-slate-400" />
                    {course.duration.split("·")[1]?.trim() ?? course.duration}
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="calendar" size={16} className="text-slate-400" />
                    Updated {course.updated}
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="graduation" size={16} className="text-slate-400" />
                    {course.level}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {firstLesson && (
                    <Link
                      href={lessonHref(course, firstLesson)}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                    >
                      <Icon name="play" size={15} />
                      Start the first lesson
                    </Link>
                  )}
                  <Link
                    href="#curriculum"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    View curriculum
                    <Icon name="chevron-down" size={15} />
                  </Link>
                </div>
              </div>

              {/* Course card */}
              <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_28px_70px_-30px_rgba(15,23,42,0.35)]">
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${course.color.bg} ${course.color.text} ring-1 ${course.color.ring}`}
                  >
                    <Icon name={course.icon} size={24} />
                  </span>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white">
                    {course.shortName}
                  </span>
                </div>

                <h2 className="mt-5 text-base font-semibold text-slate-900">
                  Course at a glance
                </h2>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                      Lessons
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">
                      {lessons.length}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                      Level
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">
                      {course.level}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                      Format
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">
                      Text + diagrams
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                      Includes
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">
                      Labs &amp; quizzes
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <CourseProgress course={course.slug} lessons={lessonLinks} />
                </div>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Tools you will use
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {course.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-50 px-2 py-1 text-[0.68rem] font-medium text-slate-600 ring-1 ring-slate-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                What you will learn
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Skills you can use on day one
              </h2>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <Icon
                      name="check-circle"
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <p className="text-sm leading-6 text-slate-700">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm">
                  <Icon name="target" size={18} />
                </span>
                <h2 className="text-lg font-semibold text-slate-900">
                  Before you start
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {course.prerequisites.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-6 text-slate-600"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                  Recommended pace
                </p>
                <p className="mt-1.5 text-sm leading-6 text-blue-900">
                  One lesson per sitting. Read it, run the commands, then take
                  the quiz before moving on.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section
          id="curriculum"
          className="border-y border-slate-200 bg-slate-50"
        >
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
            <CourseCurriculum course={course.slug} modules={course.modules} />

            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row">
              <div>
                <p className="font-semibold text-slate-900">
                  Not sure where to start?
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Begin with {firstLesson?.title ?? "the first lesson"} — it is
                  free and takes {firstLesson?.duration ?? "20 minutes"}.
                </p>
              </div>
              {firstLesson && (
                <Link
                  href={lessonHref(course, firstLesson)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Start now
                  <Icon name="arrow-right" size={15} />
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                  Keep building
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                  Related learning paths
                </h2>
              </div>
              <Link
                href="/learn"
                className="hidden items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex"
              >
                All paths
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <CourseCard key={item.slug} course={item} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
