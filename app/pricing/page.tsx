import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Course Access",
  description: "All Learning Tree courses, labs, and projects are currently free to access.",
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-slate-50 px-6 py-20 text-slate-900">
        <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <h1 className="text-4xl font-bold tracking-tight">All courses are currently free</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Open any lesson, lab, or capstone project. You can start without an account or a subscription.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/learn" className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
              Browse learning paths
            </Link>
            <Link href="/premium" className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold hover:bg-slate-50">
              Browse advanced courses
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
