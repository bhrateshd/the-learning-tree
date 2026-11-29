import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with The Learning Tree.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <section className="mx-auto max-w-3xl px-6 py-24">
          <p className="font-semibold text-blue-600">CONTACT</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            We&apos;d love to hear from you.
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Questions about a course, a purchase, or something else?
            Reach out and we&apos;ll get back to you.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-7">
              <h2 className="text-lg font-semibold">Support</h2>
              <p className="mt-2 text-sm text-slate-600">
                Help with accounts, premium access, payments and course
                content.
              </p>
              <a
                href="mailto:support@thelearningtree.example"
                className="mt-4 inline-block font-semibold text-blue-600 hover:underline"
              >
                support@thelearningtree.example
              </a>
            </div>
            <div className="rounded-xl border border-slate-200 p-7">
              <h2 className="text-lg font-semibold">YouTube</h2>
              <p className="mt-2 text-sm text-slate-600">
                Tutorials, walkthroughs and practical demos.
              </p>
              <a
                href="https://www.youtube.com/@TheLearning_Tree"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-blue-600 hover:underline"
              >
                @TheLearning_Tree →
              </a>
            </div>
          </div>

          <p className="mt-10 text-sm text-slate-500">
            Replace the contact email above with your real support
            address before launching.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
