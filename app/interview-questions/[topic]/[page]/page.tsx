import { micromark } from "micromark";
import { gfmTable, gfmTableHtml } from "micromark-extension-gfm-table";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { interviewTopics, pageCount, questionsPerPage, type SourceQuestion } from "@/lib/interview-questions";

type Props = PageProps<"/interview-questions/[topic]/[page]">;
export const dynamicParams = false;

const markdownOptions = { extensions: [gfmTable()], htmlExtensions: [gfmTableHtml()] };

function Answer({ markdown }: { markdown: string }) {
  if (!markdown) return <p className="mt-4 italic text-slate-600">No answer was provided in the source notes.</p>;

  // Some illustrated handbooks put a full-page diagram before the first sentence.
  const answerStart = markdown.search(/^\*\*Interview answer:\*\*/im);
  const hasLeadDiagram = answerStart > 0 && markdown.slice(0, answerStart).includes("](/interview-diagrams/");
  const sections = hasLeadDiagram
    ? [markdown.slice(answerStart), markdown.slice(0, answerStart)]
    : [markdown];

  return sections.map((section, index) => (
    <div key={index} className="lesson-content interview-answer" dangerouslySetInnerHTML={{ __html: micromark(section, markdownOptions) }} />
  ));
}

export function generateStaticParams() {
  return interviewTopics.flatMap(({ slug, count }) =>
    Array.from({ length: pageCount(count) }, (_, i) => ({ topic: slug, page: String(i + 1) })),
  );
}

async function pageInfo({ params }: Props) {
  const { topic, page } = await params;
  const bank = interviewTopics.find(({ slug }) => slug === topic);
  const number = Number(page);
  if (!bank || !Number.isInteger(number) || String(number) !== page || number < 1 || number > pageCount(bank.count)) notFound();
  return { bank, number };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { bank, number } = await pageInfo(props);
  return { title: `${bank.title} interview questions | Page ${number}` };
}

export default async function QuestionsPage(props: Props) {
  const { bank, number } = await pageInfo(props);
  const questions: SourceQuestion[] = (await import(`@/content/interviews/${bank.slug}.json`)).default;
  const start = (number - 1) * questionsPerPage;
  const last = pageCount(bank.count);
  const base = `/interview-questions/${bank.slug}`;
  const visible = questions.slice(start, start + questionsPerPage);
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12 text-slate-900">
        <Link href="/interview-questions" className="font-semibold text-blue-700 hover:underline">All interview topics</Link>
        <h1 className="mt-5 text-3xl font-bold tracking-tight">{bank.title} interview questions</h1>
        <p className="mt-3 text-slate-600">Questions {start + 1}–{Math.min(start + questionsPerPage, bank.count)} of {bank.count}</p>
        <nav id="question-index" aria-label="Questions on this page" className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="font-bold">Questions on this page</h2>
          <ol start={start + 1} className="mt-3 list-decimal space-y-2 pl-7 text-sm leading-6 marker:text-slate-500">
            {visible.map(({ question }, i) => <li key={question}><a className="text-blue-700 hover:underline" href={`#q${start + i + 1}`}>{question}</a></li>)}
          </ol>
        </nav>
        <div className="my-8 space-y-8">
          {visible.map(({ question, answer, source, answerSource }, i) => (
            <article key={question} id={`q${start + i + 1}`} className="min-w-0 rounded-xl border border-slate-200 p-5 sm:p-8">
              <h2 className="border-b border-slate-200 pb-4 text-xl font-bold tracking-tight sm:text-2xl">
                <span className="text-blue-700">Q{start + i + 1}.</span> {question}
              </h2>
              <Answer markdown={answer} />
              <footer className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-200 pt-3 text-xs">
                <p className="min-w-0 break-all text-slate-500">Source: {source}{answerSource && ` · Answer: ${answerSource}`}</p>
                <a className="font-semibold text-blue-700 hover:underline" href="#question-index">Back to questions</a>
              </footer>
            </article>
          ))}
        </div>
        <nav aria-label="Question pages" className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
          {number > 1 && <Link href={`${base}/${number - 1}`} className="text-blue-700 hover:underline">Previous page</Link>}
          <span>Page {number} of {last}</span>
          {number < last && <Link href={`${base}/${number + 1}`} className="text-blue-700 hover:underline">Next page</Link>}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
