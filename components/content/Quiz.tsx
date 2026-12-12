"use client";

import { useState } from "react";
import Icon from "@/components/Icon";

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface QuizProps {
  questions: QuizQuestion[];
  title?: string;
}

export default function Quiz({
  questions,
  title = "Check your understanding",
}: QuizProps) {
  const [selected, setSelected] = useState<Record<number, number>>({});
  const answered = Object.keys(selected).length;
  const score = questions.reduce(
    (total, question, index) =>
      selected[index] === question.answer ? total + 1 : total,
    0,
  );

  function choose(questionIndex: number, optionIndex: number) {
    if (selected[questionIndex] !== undefined) return;
    setSelected((current) => ({ ...current, [questionIndex]: optionIndex }));
  }

  function reset() {
    setSelected({});
  }

  return (
    <section className="my-10 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Icon name="target" size={19} />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="text-xs text-slate-500">
              {questions.length} questions · instant feedback
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200">
            {score} / {questions.length}
          </span>
          {answered > 0 && (
            <button
              type="button"
              onClick={reset}
              className="text-xs font-semibold text-slate-500 underline-offset-4 hover:text-slate-900 hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {questions.map((question, questionIndex) => {
          const choice = selected[questionIndex];
          const hasAnswered = choice !== undefined;
          const isCorrect = choice === question.answer;

          return (
            <div key={question.question} className="px-6 py-6">
              <p className="flex gap-3 text-[0.98rem] font-semibold leading-7 text-slate-900">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                  {questionIndex + 1}
                </span>
                {question.question}
              </p>

              <div
                className="mt-4 grid gap-2 sm:pl-9"
                role="group"
                aria-label={`Question ${questionIndex + 1}`}
              >
                {question.options.map((option, optionIndex) => {
                  const isChosen = choice === optionIndex;
                  const isAnswer = question.answer === optionIndex;

                  let classes =
                    "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40";
                  if (hasAnswered && isAnswer) {
                    classes =
                      "border-emerald-300 bg-emerald-50 text-emerald-900";
                  } else if (hasAnswered && isChosen) {
                    classes = "border-rose-300 bg-rose-50 text-rose-900";
                  } else if (hasAnswered) {
                    classes = "border-slate-200 bg-white text-slate-400";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(questionIndex, optionIndex)}
                      aria-pressed={isChosen}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${classes}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300/70 text-[0.65rem] font-bold">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        {option}
                      </span>
                      {hasAnswered && isAnswer && (
                        <Icon
                          name="check-circle"
                          size={17}
                          className="shrink-0 text-emerald-600"
                        />
                      )}
                      {hasAnswered && isChosen && !isAnswer && (
                        <Icon
                          name="x"
                          size={16}
                          className="shrink-0 text-rose-500"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-6 sm:ml-9 ${
                    isCorrect
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                      : "border-amber-200 bg-amber-50/70 text-amber-900"
                  }`}
                >
                  <span className="font-semibold">
                    {isCorrect ? "Correct. " : "Not quite. "}
                  </span>
                  {question.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
