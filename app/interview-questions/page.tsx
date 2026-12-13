import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { interviewTopics } from "@/lib/interview-questions";

export const metadata: Metadata = {
  title: "Interview Questions",
  description: "Practice DevOps interviews with scenario questions, worked answers, architecture diagrams and commands.",
};

export default function InterviewQuestionsPage() {
  const total = interviewTopics.reduce((sum, topic) => sum + topic.count, 0);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        <header className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">Interview preparation</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Interview questions</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Practice {total} questions across {interviewTopics.length} topics. Explain your reasoning
              out loud, then expand the question to read the answer from the source notes.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-6 py-10">
          <nav id="topics" aria-label="Interview topics" className="scroll-mt-24">
            <h2 className="text-xl font-bold">Choose a topic</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {interviewTopics.map(({ slug, title, count }) => (
                <li key={slug}>
                  <Link href={`/interview-questions/${slug}/1`} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-3 text-sm font-medium hover:border-blue-400 hover:text-blue-700">
                    {title}<span className="rounded bg-slate-100 px-2 text-slate-600">{count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
