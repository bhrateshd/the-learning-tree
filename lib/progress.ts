"use client";

import { useCallback, useEffect, useState } from "react";

// Learning progress is stored locally in the browser. No account is required
// to track progress, and nothing is sent to a server.

const STORAGE_KEY = "tlt-progress-v1";
const EVENT_NAME = "tlt-progress-change";

export type ProgressMap = Record<string, string[]>;

export function readProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as ProgressMap;
  } catch {
    return {};
  }
}

function writeProgress(progress: ProgressMap): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // Storage can be unavailable in private mode; progress simply won't persist.
  }
}

export function getCompleted(course: string): string[] {
  return readProgress()[course] ?? [];
}

export function setLessonComplete(
  course: string,
  lesson: string,
  complete: boolean,
): void {
  const progress = readProgress();
  const current = new Set(progress[course] ?? []);
  if (complete) current.add(lesson);
  else current.delete(lesson);
  progress[course] = Array.from(current);
  writeProgress(progress);
}

export function isLessonComplete(course: string, lesson: string): boolean {
  return getCompleted(course).includes(lesson);
}

/** Subscribe to progress changes for one course. */
export function useCourseProgress(course: string) {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setCompleted(getCompleted(course));
    sync();
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, [course]);

  const toggle = useCallback(
    (lesson: string, complete?: boolean) => {
      const next = complete ?? !getCompleted(course).includes(lesson);
      setLessonComplete(course, lesson, next);
      setCompleted(getCompleted(course));
    },
    [course],
  );

  const markComplete = useCallback(
    (lesson: string) => toggle(lesson, true),
    [toggle],
  );

  return {
    completed,
    isComplete: (lesson: string) => completed.includes(lesson),
    toggle,
    markComplete,
  };
}
