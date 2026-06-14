"use client";

import { useState, useEffect, useCallback } from "react";
import { LETTERS, pad2, type Question } from "@/lib/quiz";

type QuizProps = {
  label: string;
  queue: Question[];
  picks: (number | null)[];
  onPick: (idx: number, choice: number) => void;
  onFinish: () => void;
};

export default function Quiz({
  label,
  queue,
  picks,
  onPick,
  onFinish,
}: QuizProps) {
  const [idx, setIdx] = useState(0);
  const n = queue.length;
  const q = queue[idx];
  const picked = picks[idx];
  const answered = picked !== null && picked !== undefined;
  const correct = picks.filter((p, i) => p === queue[i].answer).length;
  const pct = Math.round(((idx + (answered ? 1 : 0)) / n) * 100);
  const isRight = picked === q.answer;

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
    if (idx >= n - 1) {
      onFinish();
      return;
    }
    setIdx((v) => v + 1);
  }, [idx, n, picks, onFinish]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (["1", "2", "3", "4"].includes(e.key)) {
        choose(parseInt(e.key, 10) - 1);
      } else if (e.key === "Enter" || e.key === "ArrowRight") {
        if (picks[idx] !== null && picks[idx] !== undefined) {
          e.preventDefault();
          advance();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [choose, advance, picks, idx]);

  return (
    <section className="screen">
      <div className="quiz-top">
        <div className="progress-row">
          <div className="odometer">
            <span className="cur">{pad2(idx + 1)}</span>
            <span className="sep">/</span>
            <span>{pad2(n)}</span>
            &nbsp;<span className="lbl">{label}</span>
          </div>
          <div className="score-chip">
            ✓ <b>{correct}</b> correct
          </div>
        </div>
        <div className="bar">
          <i style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="qcard">
        <div className="qcat">{q.cat}</div>
        <div className="qtext">{q.q}</div>
        <div className="opts">
          {q.options.map((o, i) => {
            let cls = "opt";
            if (answered) {
              if (i === q.answer) cls += " correct";
              else if (i === picked) cls += " wrong";
              else cls += " dim";
            }
            return (
              <button
                key={i}
                className={cls}
                disabled={answered}
                onClick={() => choose(i)}
              >
                <span className="mk">{LETTERS[i]}</span>
                <span className="ot">{o}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={"explain" + (isRight ? "" : " miss")}>
            <span className="lab">
              {isRight ? "Correct" : "The answer is " + LETTERS[q.answer]}
            </span>
            {q.why}
          </div>
        )}

        <div className="qfoot">
          <span className="kbd-hint">
            <kbd>1</kbd>
            <kbd>2</kbd>
            <kbd>3</kbd> to answer · <kbd>↵</kbd> next
          </span>
          <button className="btn btn-primary" disabled={!answered} onClick={advance}>
            {idx === n - 1 ? "See results" : "Next question"} →
          </button>
        </div>
      </div>
    </section>
  );
}
