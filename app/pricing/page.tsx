import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CheckoutButton from "@/components/CheckoutButton";
import { plans } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple pricing for The Learning Tree. Free lessons plus premium courses, resources and support.",
};

const faqs = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. Premium Monthly and Annual can be cancelled at any time from the Stripe billing portal; access continues until the end of your paid period.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Checkout is powered by Stripe and supports major credit/debit cards and other methods enabled in your Stripe account.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes — see our Terms of Service. In short, we offer a 14-day money-back guarantee on premium purchases if you are not satisfied.",
  },
  {
    q: "Do I need a subscription for the free content?",
    a: "No. All free lessons and public resources remain free forever.",
  },
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        {/* Hero */}
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="font-semibold text-blue-600">PRICING</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Simple pricing. Serious learning.
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Start free. Upgrade when you want premium courses, advanced
              material, projects and downloads.
            </p>
          </div>
        </section>

        {/* Plans */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 lg:grid-cols-4 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-7 ${
                  plan.highlighted
                    ? "border-blue-600 shadow-xl ring-1 ring-blue-600"
                    : "border-slate-200"
                }`}
              >
                {plan.badge && (
                  <span className="mb-4 inline-block self-start rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                    {plan.badge}
                  </span>
                )}
                <h2 className="text-xl font-semibold">{plan.name}</h2>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm text-slate-500">
                    {plan.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {plan.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-bold text-blue-600"
                      >
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {plan.checkout ? (
                    <CheckoutButton
                      planId={plan.id}
                      label={plan.checkout.cta}
                      className={`w-full rounded-lg px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                        plan.highlighted
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "border border-slate-300 text-slate-900 hover:bg-slate-50"
                      }`}
                    />
                  ) : (
                    <Link
                      href="/learn/linux"
                      className="block w-full rounded-lg border border-slate-300 px-5 py-3 text-center text-sm font-semibold transition hover:bg-slate-50"
                    >
                      Start Learning Free
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Secure checkout powered by Stripe. Prices in USD. Taxes may
            apply.
          </p>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-3xl px-6 py-20">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Frequently asked questions
            </h2>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-slate-200 bg-white p-6"
                >
                  <summary className="cursor-pointer font-semibold text-slate-900">
                    {faq.q}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
