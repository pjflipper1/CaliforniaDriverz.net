"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import questions from "@/data/questions.js";
import {
  TEST_PASS,
  shuffle,
  type ExamVariant,
  type Question,
  type QuizSession,
} from "@/lib/quiz";

const SESSION_KEY = "ca-driver-quiz-session";
const VARIANT_KEY = "ca-driver-exam-variant";
const SUBMIT_TEXT_KEY = "ca-driver-submit-text";

type QuizContextValue = {
  examVariant: ExamVariant;
  setExamVariant: (v: ExamVariant) => void;
  session: QuizSession | null;
  submitText: string;
  setSubmitText: (text: string) => void;
  startSession: (
    label: string,
    queue: Question[],
    passN?: number | null
  ) => void;
  startExam: (variant?: ExamVariant) => void;
  handlePick: (idx: number, choice: number) => void;
  goHome: () => void;
  retry: () => void;
  exitSession: () => void;
};

const QuizContext = createContext<QuizContextValue | null>(null);

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within QuizProvider");
  return ctx;
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [examVariant, setExamVariantState] = useState<ExamVariant>("teen");
  const [session, setSession] = useState<QuizSession | null>(null);
  const [submitText, setSubmitTextState] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      if (stored) setSession(JSON.parse(stored));
      const variant = sessionStorage.getItem(VARIANT_KEY);
      if (variant === "teen" || variant === "adult") {
        setExamVariantState(variant);
      }
      const storedText = sessionStorage.getItem(SUBMIT_TEXT_KEY);
      if (storedText) setSubmitTextState(storedText);
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (session) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }, [session, ready]);

  const setSubmitText = useCallback((text: string) => {
    setSubmitTextState(text);
    sessionStorage.setItem(SUBMIT_TEXT_KEY, text);
  }, []);

  const setExamVariant = useCallback((v: ExamVariant) => {
    setExamVariantState(v);
    sessionStorage.setItem(VARIANT_KEY, v);
  }, []);

  const startSession = useCallback(
    (label: string, queue: Question[], passN: number | null = null) => {
      setSession({
        label,
        queue,
        passN,
        picks: new Array(queue.length).fill(null),
      });
      router.push("/quiz");
    },
    [router]
  );

  const startExam = useCallback(
    (variant?: ExamVariant) => {
      const v = variant ?? examVariant;
      if (variant) {
        setExamVariantState(v);
        sessionStorage.setItem(VARIANT_KEY, v);
      }
      const cfg = TEST_PASS[v];
      setSession({
        label: `Mock Exam · ${cfg.n} Questions`,
        queue: shuffle(questions).slice(0, cfg.n),
        passN: cfg.pass,
        picks: new Array(cfg.n).fill(null),
      });
      router.push("/quiz");
    },
    [examVariant, router]
  );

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
    setSubmitTextState("");
    sessionStorage.removeItem(SUBMIT_TEXT_KEY);
    router.push("/");
  }, [router]);

  const retry = useCallback(() => {
    if (!session) return goHome();
    startExam();
  }, [session, startExam, goHome]);

  const exitSession = useCallback(() => {
    if (window.confirm("End this session and start a new exam?")) {
      startExam();
    }
  }, [startExam]);

  if (!ready) return null;

  return (
    <QuizContext.Provider
      value={{
        examVariant,
        setExamVariant,
        session,
        submitText,
        setSubmitText,
        startSession,
        startExam,
        handlePick,
        goHome,
        retry,
        exitSession,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}
