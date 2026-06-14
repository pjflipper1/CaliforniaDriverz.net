"use client";

import { useEffect } from "react";
import type { QuizSession } from "@/lib/quiz";

type ResultsProps = {
  session: QuizSession;
  onReview: () => void;
  onRetry: () => void;
  onHome: () => void;
};

export default function Results({
  session,
  onReview,
  onRetry,
  onHome,
}: ResultsProps) {
  const { queue, picks, passN } = session;
  const n = queue.length;
  const correct = picks.filter((p, i) => p === queue[i].answer).length;
  const pct = Math.round((correct / n) * 100);
  const isExam = passN !== null && passN !== undefined;
  const passed = isExam && correct >= passN;
  const missCount = picks.filter((p, i) => p !== queue[i].answer).length;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const cats: Record<string, { c: number; t: number }> = {};
  queue.forEach((q, i) => {
    const c = (cats[q.cat] = cats[q.cat] || { c: 0, t: 0 });
    c.t++;
    if (picks[i] === q.answer) c.c++;
  });
  const catRows = Object.keys(cats).sort(
    (a, b) => cats[a].c / cats[a].t - cats[b].c / cats[b].t
  );

  const circ = 2 * Math.PI * 54;
  const off = circ * (1 - pct / 100);
  const ringColor =
    pct >= 83 ? "var(--green)" : pct >= 70 ? "var(--amber)" : "var(--red)";

  return (
    <section className="screen">
      <div className="result-card">
        {isExam ? (
          <div className={"verdict " + (passed ? "pass" : "fail")}>
            {passed ? "✓ You passed" : "Keep practicing"}
          </div>
        ) : (
          <div className="verdict pass">Session complete</div>
        )}

        <div className="ring">
          <svg width="128" height="128">
            <circle
              cx="64"
              cy="64"
              r="54"
              fill="none"
              stroke="var(--line-soft)"
              strokeWidth="11"
            />
            <circle
              cx="64"
              cy="64"
              r="54"
              fill="none"
              stroke={ringColor}
              strokeWidth="11"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={off}
            />
          </svg>
          <div className="rt">
            <b>{pct}%</b>
            <span>
              {correct} / {n}
            </span>
          </div>
        </div>

        {isExam ? (
          <div className="result-line">
            {passed ? (
              <>
                You needed {passN} correct and got <b>{correct}</b>. On the real exam,
                that&rsquo;s a pass.
              </>
            ) : (
              <>
                You needed {passN} of {n}. You&rsquo;re{" "}
                {Math.max(0, passN - correct)} short — review the misses and run it
                again.
              </>
            )}
          </div>
        ) : (
          <div className="result-line">
            You answered <b>{correct}</b> of {n} correctly.
          </div>
        )}

        <div className="breakdown">
          <h3>How each topic went</h3>
          {catRows.map((cat) => {
            const o = cats[cat];
            const p = Math.round((o.c / o.t) * 100);
            const col =
              p >= 80 ? "var(--green)" : p >= 50 ? "var(--amber)" : "var(--red)";
            return (
              <div className="brow" key={cat}>
                <span className="bn">{cat}</span>
                <span className="btrack">
                  <i style={{ width: `${p}%`, background: col }} />
                </span>
                <span className="bfrac">
                  {o.c}/{o.t}
                </span>
              </div>
            );
          })}
        </div>

        <div className="result-actions">
          {missCount > 0 && (
            <button className="btn btn-ghost" onClick={onReview}>
              Review {missCount} missed
            </button>
          )}
          <button className="btn btn-ghost" onClick={onRetry}>
            Try again
          </button>
          <button className="btn btn-primary" onClick={onHome}>
            Back to menu
          </button>
        </div>
      </div>
    </section>
  );
}
