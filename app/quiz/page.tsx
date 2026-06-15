"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AdvertisementDisplay from "@/components/AdvertisementDisplay";
import ProgressBar from "@/components/ProgressBar";
import Quiz from "@/components/Quiz";
import SubmitBar from "@/components/SubmitBar";
import WhoIsTestingBar from "@/components/WhoIsTestingBar";
import { useQuiz } from "@/context/QuizContext";
import type { ExamVariant } from "@/lib/quiz";

export default function QuizPage() {
  const router = useRouter();
  const {
    session,
    examVariant,
    setExamVariant,
    startExam,
    handlePick,
    exitSession,
    setSubmitText,
  } = useQuiz();
  const started = useRef(false);
  const [progress, setProgress] = useState({ current: 1, total: 1 });

  useEffect(() => {
    if (!session && !started.current) {
      started.current = true;
      startExam();
    }
  }, [session, startExam]);

  const handleVariantChange = useCallback(
    (v: ExamVariant) => {
      if (v === examVariant) return;
      const hasAnswers = session?.picks.some((p) => p !== null) ?? false;
      if (
        hasAnswers &&
        !window.confirm("Changing age will restart your exam. Continue?")
      ) {
        return;
      }
      setExamVariant(v);
      startExam(v);
    },
    [examVariant, session, setExamVariant, startExam]
  );

  const handleSubmit = useCallback(
    (text: string) => {
      setSubmitText(text);
      router.push("/results");
    },
    [router, setSubmitText]
  );

  if (!session) return null;

  return (
    <div className="quiz-layout">
      <div className="quiz-main-column">
        <Quiz
          label={session.label}
          queue={session.queue}
          picks={session.picks}
          onPick={handlePick}
          onExit={exitSession}
          onProgressChange={setProgress}
        />
        <aside className="quiz-ads">
          <AdvertisementDisplay />
        </aside>
      </div>
      <aside className="quiz-rail">
        <ProgressBar current={progress.current} total={progress.total} />
        <WhoIsTestingBar
          examVariant={examVariant}
          onVariantChange={handleVariantChange}
        />
        <SubmitBar onSubmit={handleSubmit} />
      </aside>
    </div>
  );
}
