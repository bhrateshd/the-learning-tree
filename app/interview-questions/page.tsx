import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { interviewTopics } from "@/lib/interview-questions";

export const metadata: Metadata = {
  title: "Interview Questions",
  description: "Practice DevOps interviews with scenario questions, worked answers, architecture diagrams and commands.",
};

export default function InterviewQuestionsPage() {
  const total = interviewTopics.reduce((sum, topic) => sum + topic.questions.length, 0);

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
              out loud, then open the answer to compare approaches.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-6 py-10">
          <nav id="topics" aria-label="Interview topics" className="scroll-mt-24">
            <h2 className="text-xl font-bold">Choose a topic</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {interviewTopics.map(({ id, title, questions }) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-3 text-sm font-medium hover:border-blue-400 hover:text-blue-700">
                    {title}<span className="rounded bg-slate-100 px-2 text-slate-600">{questions.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {interviewTopics.map(({ id, title, questions }) => (
            <section key={id} id={id} className="mt-12 scroll-mt-24">
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
                <a href="#topics" className="shrink-0 text-sm font-semibold text-blue-700 hover:underline">All topics</a>
              </div>
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                {questions.map(([prompt, answer, example]) => (
                  <details key={prompt} className="px-4 sm:px-6">
                    <summary className="cursor-pointer py-4 font-semibold marker:text-blue-600 hover:text-blue-700">{prompt}</summary>
                    <div className="pb-5">
                      <p className="max-w-prose leading-7 text-slate-700">{answer}</p>
                      {example && <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm leading-6 text-slate-100"><code>{example}</code></pre>}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
