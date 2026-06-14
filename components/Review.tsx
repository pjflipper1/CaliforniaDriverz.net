"use client";

import { useEffect } from "react";
import type { QuizSession } from "@/lib/quiz";

type ReviewProps = {
  session: QuizSession;
  onBack: () => void;
  onHome: () => void;
};

export default function Review({ session, onBack, onHome }: ReviewProps) {
  const { queue, picks } = session;
  const missed = queue
    .map((q, i) => ({ q, p: picks[i] }))
    .filter((o) => o.p !== o.q.answer);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="screen">
      <div className="section-head">
        <h2>Review · {missed.length} missed</h2>
        <span className="hint">learn the rule</span>
      </div>

      {missed.length === 0 ? (
        <div className="empty">
          <div className="big">Nothing missed 🎉</div>
          Clean run — every answer was correct.
        </div>
      ) : (
        missed.map(({ q, p }, idx) => (
          <div className="review-item" key={idx}>
            <div className="rq">{q.q}</div>
            {p !== null && p !== undefined ? (
              <div className="ra bad">
                <span className="ic">✗</span>
                <span>Your answer: {q.options[p]}</span>
              </div>
            ) : (
              <div className="ra bad">
                <span className="ic">—</span>
                <span>Skipped</span>
              </div>
            )}
            <div className="ra good">
              <span className="ic">✓</span>
              <span>Correct: {q.options[q.answer]}</span>
            </div>
            <div className="rw">{q.why}</div>
          </div>
        ))
      )}

      <div className="result-actions" style={{ justifyContent: "flex-start" }}>
        <button className="btn btn-ghost" onClick={onBack}>
          ← Back to results
        </button>
        <button className="btn btn-primary" onClick={onHome}>
          Back to menu
        </button>
      </div>
    </section>
  );
}
