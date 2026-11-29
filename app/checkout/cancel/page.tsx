import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Checkout cancelled",
  description: "Your checkout was cancelled. No charges were made.",
};

export default function CheckoutCancelPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <section className="mx-auto max-w-2xl px-6 py-24 text-center">
          <div
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl"
          >
            ←
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight">
            Checkout cancelled
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            No worries — you haven&apos;t been charged. You can pick a
            plan whenever you&apos;re ready.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/pricing"
              className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Back to Pricing
            </Link>
            <Link
              href="/premium"
              className="rounded-lg border border-slate-300 px-7 py-3.5 font-semibold transition hover:bg-slate-50"
            >
              See Premium
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
