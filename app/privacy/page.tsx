import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Learning Tree collects and protects your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <article className="mx-auto max-w-3xl px-6 py-24">
          <p className="font-semibold text-blue-600">LEGAL</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            Last updated: see deployment date.
          </p>

          <div className="docs-content mt-10 space-y-2">
            <p>
              This is a template privacy policy for The Learning Tree.
              Review it and have it checked before launching, and
              replace any placeholders with your real details.
            </p>

            <h2>Information we collect</h2>
            <ul>
              <li>
                <strong>Account data:</strong> email address and
                credentials when you create an account (handled by our
                authentication provider).
              </li>
              <li>
                <strong>Payment data:</strong> billing and payment
                details processed securely by Stripe. We never store
                full card numbers.
              </li>
              <li>
                <strong>Usage data:</strong> basic analytics about which
                pages you visit to improve the site.
              </li>
            </ul>

            <h2>How we use information</h2>
            <ul>
              <li>Provide and improve our courses and resources.</li>
              <li>Process purchases, subscriptions and receipts.</li>
              <li>Send service emails (e.g. confirmations, support).</li>
              <li>Comply with legal obligations.</li>
            </ul>

            <h2>Sharing</h2>
            <p>
              We share data only with service providers needed to
              operate the site (e.g. hosting on Vercel, payments via
              Stripe, authentication via Supabase) and when required by
              law. We do not sell your personal data.
            </p>

            <h2>Cookies</h2>
            <p>
              We use strictly necessary cookies/local storage to keep
              you signed in and remember preferences, plus optional
              analytics if enabled.
            </p>

            <h2>Your rights</h2>
            <p>
              Depending on your location, you may have rights to
              access, correct, delete or export your data, or to object
              to processing. Contact us at the address on our{" "}
              <a href="/contact">contact page</a>.
            </p>

            <h2>Data security</h2>
            <p>
              We use industry-standard measures to protect your
              information. No method of transmission or storage is
              100% secure.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about privacy? See our{" "}
              <a href="/contact">contact page</a>.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
