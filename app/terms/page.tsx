import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of The Learning Tree.",
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <article className="mx-auto max-w-3xl px-6 py-24">
          <p className="font-semibold text-blue-600">LEGAL</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            Last updated: see deployment date.
          </p>

          <div className="docs-content mt-10 space-y-2">
            <p>
              This is a template terms of service for The Learning
              Tree. Review it and have it checked before launching, and
              replace any placeholders with your real details.
            </p>

            <h2>Using the site</h2>
            <p>
              You agree to use The Learning Tree only for lawful
              purposes and not to misuse, resell, or redistribute
              premium content except as expressly permitted.
            </p>

            <h2>Accounts</h2>
            <p>
              You are responsible for keeping your account credentials
              secure and for activity under your account.
            </p>

            <h2>Purchases &amp; subscriptions</h2>
            <ul>
              <li>
                Payments are processed securely by Stripe.
              </li>
              <li>
                Subscriptions renew automatically until cancelled; you
                can cancel anytime and access continues until the end
                of the paid period.
              </li>
              <li>
                Lifetime purchases are one-time and include future
                content additions to premium, as stated at purchase.
              </li>
            </ul>

            <h2 id="refunds">Refunds</h2>
            <p>
              We offer a 14-day money-back guarantee on premium
              purchases. Contact us within 14 days of purchase with
              your order reference for a full refund. Free content has
              no charge.
            </p>

            <h2>Content</h2>
            <p>
              Course materials remain the intellectual property of
              The Learning Tree. You receive a personal, non-transferable
              license to use them for your own learning.
            </p>

            <h2>Disclaimer</h2>
            <p>
              Content is provided for educational purposes &quot;as
              is&quot;, without warranty. Technology changes; verify
              instructions before applying them in production.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms? See our{" "}
              <a href="/contact">contact page</a>.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
