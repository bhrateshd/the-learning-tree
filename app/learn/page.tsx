import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import CourseCatalog from "@/components/learn/CourseCatalog";
import {
  courseCategories,
  courseLessons,
  courseLevels,
  courses,
} from "@/lib/courses";

export const metadata: Metadata = {
  title: "Learning Paths",
  description:
    "Learn DevOps, Linux, AWS, Docker, Kubernetes, Argo CD, Jenkins, GitHub Actions, Helm and Terraform with architecture diagrams, commands and labs.",
};

const totalLessons = courses.reduce(
  (total, course) => total + courseLessons(course).length,
  0,
);

const method = [
  {
    icon: "book" as const,
    title: "Read the mental model",
    body: "Each lesson starts with the concept, a diagram and the reason it matters in production — not a wall of commands.",
  },
  {
    icon: "terminal" as const,
    title: "Run the commands",
    body: "Copy-ready examples, expected output and the flags that actually matter. Every command is explained in context.",
  },
  {
    icon: "flask" as const,
    title: "Prove it in a lab",
    body: "Hands-on labs, troubleshooting scenarios and quizzes turn reading into recall you can use under pressure.",
  },
];

export default function LearnPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50">
          <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
          <div
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur">
                <Icon name="compass" size={14} />
                Learning paths
              </div>
              <h1 className="mt-5 text-4xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-6xl">
                Build real skills,
                <br />
                <span className="text-gradient">one system at a time.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Learn Linux and Git, provision AWS infrastructure with Terraform,
                and deliver containers to Kubernetes. Follow architecture
                diagrams, run the commands, and check your work in labs.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                >
                  Browse the paths
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link
                  href="/learn/linux/introduction"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <Icon name="play" size={16} />
                  Start with Linux
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <Icon name="route" size={16} className="text-blue-600" />
                  {courses.length} structured paths
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="book" size={16} className="text-blue-600" />
                  {totalLessons} lessons
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="flask" size={16} className="text-blue-600" />
                  Labs &amp; projects
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="check-circle" size={16} className="text-blue-600" />
                  Free previews
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="catalog" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-20">
          <CourseCatalog
            courses={courses}
            categories={courseCategories}
            levels={courseLevels}
          />
        </section>

        <section className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                How each path works
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Understand it. Run it. Prove it.
              </h2>
              <p className="mt-4 text-slate-600">
                The same three-step rhythm in every lesson, so you spend your
                time learning instead of figuring out how to learn.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {method.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 sm:px-12 lg:px-16">
            <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
            <div
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                  Capstone project
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Deploy and recover a Kubernetes release
                </h2>
                <p className="mt-4 text-slate-300">
                  Publish a Docker image, promote its digest through Helm and Argo CD,
                  and verify that a Git revert restores the previous version.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/learn/devops/delivery-capstone"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Try the delivery capstone
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link
                  href="/learn/helm/charts-and-values"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Start with Helm
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
