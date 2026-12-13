import catalog from "@/content/interviews/catalog.json";

export const interviewTopics = catalog;
export const questionsPerPage = 15;
export const pageCount = (count: number) => Math.ceil(count / questionsPerPage);

export type SourceQuestion = {
  question: string;
  answer: string;
  source: string;
  answerSource?: string;
};
