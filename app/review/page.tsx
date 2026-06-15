"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Review from "@/components/Review";
import { useQuiz } from "@/context/QuizContext";

export default function ReviewPage() {
  const router = useRouter();
  const { session, goHome } = useQuiz();

  useEffect(() => {
    if (!session) router.replace("/");
  }, [session, router]);

  if (!session) return null;

  return (
    <Review
      session={session}
      onBack={() => router.push("/results")}
      onHome={goHome}
    />
  );
}
