"use client";

import { QuizProvider } from "@/context/QuizContext";
import AppShell from "@/components/AppShell";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QuizProvider>
      <AppShell>{children}</AppShell>
    </QuizProvider>
  );
}
