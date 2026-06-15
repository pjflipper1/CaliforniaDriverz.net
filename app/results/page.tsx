"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Results from "@/components/Results";
import { useQuiz } from "@/context/QuizContext";

export default function ResultsPage() {
  const router = useRouter();
  const { session, retry, goHome } = useQuiz();

  useEffect(() => {
    if (!session) router.replace("/");
  }, [session, router]);

  if (!session) return null;

  return (
    <Results
      session={session}
      onReview={() => router.push("/review")}
      onRetry={retry}
      onHome={goHome}
    />
  );
}
