import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Payment successful",
  description: "Your purchase at The Learning Tree was successful.",
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <section className="mx-auto max-w-2xl px-6 py-24 text-center">
          <div
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl"
          >
            ✓
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight">
            Payment successful!
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Thank you for your purchase. Stripe has sent a receipt to the
            email address you used at checkout.
          </p>
          {session_id && (
            <p className="mt-4 rounded-lg bg-slate-50 px-4 py-2.5 text-sm text-slate-500">
              Order reference:{" "}
              <span className="font-mono">{session_id}</span>
            </p>
          )}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/premium"
              className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Premium Content
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg border border-slate-300 px-7 py-3.5 font-semibold transition hover:bg-slate-50"
            >
              Go to Dashboard
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
