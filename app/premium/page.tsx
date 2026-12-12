import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import { premiumCourses } from "@/lib/premium-courses";

export const metadata: Metadata = {
  title: "Premium DevOps Courses",
  description:
    "Project-based courses in Kubernetes GitOps, AWS infrastructure with Terraform, and release engineering with GitHub Actions and Jenkins.",
};

export default function PremiumPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-slate-50 text-slate-950">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6 py-18 sm:py-24">
            <p className="text-sm font-semibold text-teal-300">The Learning Tree Premium</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
              Practice production DevOps in a sandbox
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Recover a Kubernetes release, manage a two-zone AWS network with Terraform,
              and verify a release package in GitHub Actions and Jenkins.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="#courses" className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-200">
                Explore the syllabi <Icon name="arrow-right" size={16} />
              </Link>
              <p className="text-sm text-slate-300">Free sample lessons available. Enrollment is pending.</p>
            </div>
          </div>
        </section>

        <section id="courses" aria-label="Premium course syllabi" className="mx-auto grid max-w-6xl scroll-mt-24 gap-7 px-6 py-14 sm:py-20">
          {premiumCourses.map((course) => {
            const minutes = course.lessons.reduce((total, lesson) => total + lesson.minutes, 0);
            const preview = course.lessons[0];

            return (
              <article key={course.slug} id={course.slug} className="grid scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <div className="p-6 sm:p-8">
                  <p className="flex items-center gap-2 text-sm font-medium text-blue-700">
                    <Icon name="clock" size={16} />
                    {Math.floor(minutes / 60)}h {minutes % 60}m estimated · {course.lessons.length} modules
                  </p>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight">{course.title}</h2>
                  <p className="mt-3 leading-7 text-slate-700">{course.outcome}</p>
                  <p className="mt-5 text-sm leading-6 text-slate-600">
                    <strong className="text-slate-900">Prerequisites</strong><br />
                    {course.prerequisites}
                  </p>
                  <Link href={`/premium/${course.slug}/${preview.slug}`} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">
                    Read the free sample <Icon name="arrow-right" size={16} />
                  </Link>
                </div>
                <ol className="divide-y divide-slate-200 border-t border-slate-200 bg-slate-50 px-6 lg:border-l lg:border-t-0">
                  {course.lessons.map((lesson) => (
                    <li key={lesson.slug} className="py-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-semibold">{lesson.title}</h3>
                        <span className="text-xs font-medium text-slate-600">{lesson.minutes} min</span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{lesson.description}</p>
                      {!lesson.preview && process.env.NODE_ENV === "development" && (
                        <Link href={`/premium/${course.slug}/${lesson.slug}`} className="mt-2 inline-block text-sm font-semibold text-blue-700 hover:underline">
                          Open editorial preview
                        </Link>
                      )}
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
