"use client";

import { useState, useCallback } from "react";
import Home from "@/components/Home";
import Quiz from "@/components/Quiz";
import Results from "@/components/Results";
import Review from "@/components/Review";
import questions from "@/data/questions.js";
import {
  TEST_PASS,
  shuffle,
  type ExamVariant,
  type Question,
  type QuizSession,
} from "@/lib/quiz";

type Screen = "home" | "quiz" | "results" | "review";

export default function DriverTestApp() {
  const [screen, setScreen] = useState<Screen>("home");
  const [examVariant, setExamVariant] = useState<ExamVariant>("teen");
  const [session, setSession] = useState<QuizSession | null>(null);

  const startSession = useCallback(
    (label: string, queue: Question[], passN: number | null = null) => {
      setSession({
        label,
        queue,
        passN,
        picks: new Array(queue.length).fill(null),
      });
      setScreen("quiz");
    },
    []
  );

  const startExam = useCallback(() => {
    const cfg = TEST_PASS[examVariant];
    startSession(
      `Mock Exam · ${cfg.n} Questions`,
      shuffle(questions).slice(0, cfg.n),
      cfg.pass
    );
  }, [examVariant, startSession]);

  const handlePick = useCallback((idx: number, choice: number) => {
    setSession((s) => {
      if (!s) return s;
      const picks = s.picks.slice();
      picks[idx] = choice;
      return { ...s, picks };
    });
  }, []);

  const goHome = useCallback(() => {
    setSession(null);
    setScreen("home");
  }, []);

  const retry = useCallback(() => {
    if (!session) return goHome();
    if (session.passN !== null) startExam();
    else startSession(session.label, shuffle(session.queue));
  }, [session, startExam, startSession, goHome]);

  const exitSession = useCallback(() => {
    if (window.confirm("End this session and return to the menu?")) goHome();
  }, [goHome]);

  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <div className="shield">
            CA
            <br />C
          </div>
          <div className="brand">
            Class C Knowledge Prep
            <small>California Driver Test</small>
          </div>
          <div className="topbar-spacer" />
          {screen === "quiz" && (
            <button className="exit-btn" onClick={exitSession}>
              End session
            </button>
          )}
        </div>
      </header>

      <main>
        <div className="wrap">
          {screen === "home" && (
            <Home
              examVariant={examVariant}
              setExamVariant={setExamVariant}
              onStart={startSession}
              onStartExam={startExam}
            />
          )}
          {screen === "quiz" && session && (
            <Quiz
              label={session.label}
              queue={session.queue}
              picks={session.picks}
              onPick={handlePick}
              onFinish={() => setScreen("results")}
            />
          )}
          {screen === "results" && session && (
            <Results
              session={session}
              onReview={() => setScreen("review")}
              onRetry={retry}
              onHome={goHome}
            />
          )}
          {screen === "review" && session && (
            <Review
              session={session}
              onBack={() => setScreen("results")}
              onHome={goHome}
            />
          )}
        </div>
      </main>

      <footer>
        <div className="centerline thin" />
        Practice tool for the California Class C (regular license) knowledge test.
        <br />
        460 study questions based on the California Driver Handbook. Not affiliated
        with the California DMV.
        <br />
        Always confirm current rules at{" "}
        <a href="https://dmv.ca.gov" target="_blank" rel="noopener noreferrer">
          dmv.ca.gov
        </a>
        .
      </footer>
    </>
  );
}
