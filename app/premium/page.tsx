import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Premium",
  description:
    "Everything in The Learning Tree Premium: advanced courses, downloadable resources, projects, interview prep and support.",
};

const premiumFeatures = [
  {
    title: "Premium courses",
    description:
      "Complete, structured courses that go beyond the free curriculum — from fundamentals to production-grade skills.",
  },
  {
    title: "Advanced learning paths",
    description:
      "Deep-dive tracks for Linux, DevOps, Kubernetes, Cloud and infrastructure engineering.",
  },
  {
    title: "Downloadable resources",
    description:
      "Cheat sheets, checklists, templates, configs and reference guides you can keep.",
  },
  {
    title: "Hands-on projects",
    description:
      "Real-world projects with step-by-step walkthroughs and reference solutions.",
  },
  {
    title: "Interview preparation",
    description:
      "Curated question banks, answer guides and practice scenarios.",
  },
  {
    title: "Priority support",
    description:
      "Get help faster with priority email support from the team.",
  },
];

export default function PremiumPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        {/* Hero */}
        <section className="border-b border-slate-200 bg-slate-900 text-white">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center">
            <p className="font-semibold text-blue-400">PREMIUM LEARNING</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Go deeper. Build more. Get help.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Premium unlocks the full The Learning Tree library — advanced
              courses, downloads, projects and interview preparation — on
              top of everything that&apos;s free.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/pricing"
                className="rounded-lg bg-white px-7 py-3.5 font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                See Pricing
              </Link>
              <Link
                href="/learn/linux"
                className="rounded-lg border border-slate-600 px-7 py-3.5 font-semibold text-white transition hover:bg-slate-800"
              >
                Browse Free Content
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl font-bold tracking-tight">
            What Premium includes
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {premiumFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 p-7"
              >
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-3xl px-6 py-16 text-center">
            <h2 className="text-3xl font-bold">Ready to upgrade?</h2>
            <p className="mt-4 text-slate-600">
              14-day money-back guarantee. Cancel anytime.
            </p>
            <Link
              href="/pricing"
              className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Get Premium
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
