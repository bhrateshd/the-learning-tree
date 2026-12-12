import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LessonToc from "@/components/learn/LessonToc";
import { premiumCourses } from "@/lib/premium-courses";
import { premiumLessons } from "@/lib/premium-lessons";

type Props = { params: Promise<{ course: string; lesson: string }> };

function findLesson(courseSlug: string, lessonSlug: string) {
  const course = premiumCourses.find((item) => item.slug === courseSlug);
  const lesson = course?.lessons.find((item) => item.slug === lessonSlug);
  if (!course || !lesson || (!lesson.preview && process.env.NODE_ENV !== "development")) {
    notFound();
  }
  return { course, lesson };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const { lesson } = findLesson(courseSlug, lessonSlug);
  return { title: lesson.title, description: lesson.description };
}

export default async function PremiumLesson({ params }: Props) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const { course, lesson } = findLesson(courseSlug, lessonSlug);
  const loadLesson = premiumLessons[`${course.slug}/${lesson.slug}`];
  if (!loadLesson) notFound();
  const { default: Content } = await loadLesson();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <Link href={`/premium#${course.slug}`} className="text-sm font-semibold text-blue-700 hover:underline">
          Back to {course.title}
        </Link>
        <header className="mb-8 mt-5 border-b border-slate-200 pb-8">
          <p className="text-sm font-medium text-slate-600">
            {lesson.preview ? "Free preview" : "Editorial preview"} · {lesson.minutes} min
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">{lesson.title}</h1>
          <p className="mt-4 text-lg text-slate-600">{lesson.description}</p>
        </header>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]">
          <article className="lesson-content min-w-0" data-lesson-content>
            <Content />
            <nav aria-label="Course lessons" className="not-prose mt-10 rounded-2xl border border-slate-200 p-5">
              <p className="font-semibold">Course syllabus</p>
              <ul className="mt-3 space-y-2 text-sm">
                {course.lessons.map((item) => (
                  <li key={item.slug}>
                    {item.slug === lesson.slug ? (
                      <span aria-current="page" className="font-semibold">{item.title}</span>
                    ) : item.preview || process.env.NODE_ENV === "development" ? (
                      <Link className="text-blue-700 hover:underline" href={`/premium/${course.slug}/${item.slug}`}>
                        {item.title}
                      </Link>
                    ) : (
                      <span className="text-slate-600">{item.title} · Premium</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </article>
          <aside className="hidden lg:block">
            <div className="sticky top-24"><LessonToc /></div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
