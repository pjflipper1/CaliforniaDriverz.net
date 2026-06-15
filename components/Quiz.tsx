"use client";

import { useState, useEffect, useCallback } from "react";
import QuestionDisplay from "@/components/QuestionDisplay";
import type { Question } from "@/lib/quiz";

type QuizProps = {
  label: string;
  queue: Question[];
  picks: (number | null)[];
  onPick: (idx: number, choice: number) => void;
  onExit?: () => void;
  onProgressChange?: (progress: { current: number; total: number }) => void;
};

export default function Quiz({
  label,
  queue,
  picks,
  onPick,
  onExit,
  onProgressChange,
}: QuizProps) {
  const [idx, setIdx] = useState(0);
  const n = queue.length;
  const q = queue[idx];
  const picked = picks[idx];
  const isLast = idx >= n - 1;

  useEffect(() => {
    onProgressChange?.({ current: idx + 1, total: n });
  }, [idx, n, onProgressChange]);

  useEffect(() => {
    setIdx(0);
  }, [queue]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [idx]);

  const choose = useCallback(
    (i: number) => {
      if (picks[idx] !== null && picks[idx] !== undefined) return;
      if (i >= queue[idx].options.length) return;
      onPick(idx, i);
    },
    [idx, picks, queue, onPick]
  );

  const advance = useCallback(() => {
    if (picks[idx] === null || picks[idx] === undefined) return;
    if (idx >= n - 1) return;
    setIdx((v) => v + 1);
  }, [idx, n, picks]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (["1", "2", "3", "4"].includes(e.key)) {
        choose(parseInt(e.key, 10) - 1);
      } else if (e.key === "Enter" || e.key === "ArrowRight") {
        if (picks[idx] !== null && picks[idx] !== undefined && !isLast) {
          e.preventDefault();
          advance();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [choose, advance, picks, idx, isLast]);

  return (
    <section className="screen quiz-main">
      <p className="quiz-session-label">{label}</p>
      <QuestionDisplay
        question={q}
        picked={picked}
        isLast={isLast}
        onChoose={choose}
        onAdvance={advance}
      />
      {onExit && (
        <button className="quiz-end-btn" onClick={onExit}>
          End session
        </button>
      )}
    </section>
  );
}
