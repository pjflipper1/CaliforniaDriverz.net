"use client";

import { useMemo } from "react";
import questions from "@/data/questions.js";
import {
  TEST_PASS,
  shuffle,
  groupByCategory,
  type ExamVariant,
  type Question,
} from "@/lib/quiz";

type HomeProps = {
  examVariant: ExamVariant;
  setExamVariant: (v: ExamVariant) => void;
  onStart: (label: string, queue: Question[], passN?: number | null) => void;
  onStartExam: () => void;
};

export default function Home({
  examVariant,
  setExamVariant,
  onStart,
  onStartExam,
}: HomeProps) {
  const cats = useMemo(() => groupByCategory(questions), []);
  const catNames = useMemo(() => Object.keys(cats).sort(), [cats]);
  const variant = TEST_PASS[examVariant];

  return (
    <section className="screen hero">
      <div className="eyebrow">California · Class C · Regular License</div>
      <h1>
        Study the <span className="hl">rules of the road</span>, then pass on the
        first try.
      </h1>
      <p className="hero-sub">
        A focused practice bank for the California DMV written knowledge test — one
        question at a time, with a plain-English reason behind every answer.
      </p>
      <div className="centerline" style={{ maxWidth: 340, marginTop: 8 }} />
      <div className="hero-meta">
        <div className="stat">
          <span className="n">460</span>
          <span className="l">Questions</span>
        </div>
        <div className="stat">
          <span className="n">25</span>
          <span className="l">Topics</span>
        </div>
        <div className="stat">
          <span className="n">3</span>
          <span className="l">Choices each</span>
        </div>
      </div>

      <div className="section-head">
        <h2>Choose how to study</h2>
        <span className="hint">pick a mode</span>
      </div>
      <div className="modes">
        <button className="mode feature" onClick={onStartExam}>
          <span className="badge">{variant.n} Q</span>
          <span className="tag">Exam simulation</span>
          <span className="t">Mock Exam</span>
          <span className="d">
            A full run that mirrors the real DMV test. Get your pass/fail verdict at
            the end.
          </span>
        </button>

        <div className="mode static">
          <span className="tag">Exam length</span>
          <span className="t" style={{ fontSize: 16 }}>
            Who&rsquo;s testing?
          </span>
          <div className="exam-opts">
            <button
              className="pill"
              aria-pressed={examVariant === "teen"}
              onClick={() => setExamVariant("teen")}
            >
              Under 18 · 46 Q
            </button>
            <button
              className="pill"
              aria-pressed={examVariant === "adult"}
              onClick={() => setExamVariant("adult")}
            >
              Adult 18+ · 36 Q
            </button>
          </div>
          <span className="d" style={{ marginTop: 10 }}>
            {variant.note}
          </span>
        </div>

        <button
          className="mode"
          onClick={() => onStart("Quick 10", shuffle(questions).slice(0, 10))}
        >
          <span className="tag">Warm-up</span>
          <span className="t">Quick 10</span>
          <span className="d">
            Ten random questions for a fast check-in. Great between study breaks.
          </span>
        </button>

        <button
          className="mode"
          onClick={() => onStart("Marathon · Full Bank", shuffle(questions))}
        >
          <span className="badge">460 Q</span>
          <span className="tag">Full bank</span>
          <span className="t">Marathon</span>
          <span className="d">
            Every question in the bank, shuffled. Work through it all at your own pace.
          </span>
        </button>
      </div>

      <div className="section-head">
        <h2>Or drill one topic</h2>
        <span className="hint">{catNames.length} topics</span>
      </div>
      <div className="cats">
        {catNames.map((c) => (
          <button
            key={c}
            className="cat"
            onClick={() => onStart(c, shuffle(cats[c]))}
          >
            <span className="cn">{c}</span>
            <span className="cc">{cats[c].length}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
