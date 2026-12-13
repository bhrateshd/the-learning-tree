import { micromark } from "micromark";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { interviewTopics, pageCount, questionsPerPage, type SourceQuestion } from "@/lib/interview-questions";

type Props = PageProps<"/interview-questions/[topic]/[page]">;
export const dynamicParams = false;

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
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12 text-slate-900">
        <Link href="/interview-questions" className="font-semibold text-blue-700 hover:underline">All interview topics</Link>
        <h1 className="mt-5 text-3xl font-bold tracking-tight">{bank.title} interview questions</h1>
        <p className="mt-3 text-slate-600">Questions {start + 1}–{Math.min(start + questionsPerPage, bank.count)} of {bank.count}</p>
        <div className="my-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {questions.slice(start, start + questionsPerPage).map(({ question, answer, source, answerSource }) => (
            <details key={question} className="px-4 sm:px-6">
              <summary className="cursor-pointer py-4 font-semibold marker:text-blue-600">{question}</summary>
              {answer ? (
                <div className="prose max-w-none overflow-x-auto break-words pb-3" dangerouslySetInnerHTML={{ __html: micromark(answer) }} />
              ) : <p className="pb-3 italic text-slate-600">No answer was provided in the source notes.</p>}
              <p className="break-all pb-4 text-xs text-slate-500">Source: {source}{answerSource && ` · Answer: ${answerSource}`}</p>
            </details>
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
