export const LETTERS = ["A", "B", "C", "D"] as const;

export type Question = {
  cat: string;
  q: string;
  options: string[];
  answer: number;
  why: string;
};

export type ExamVariant = "teen" | "adult";

export type QuizSession = {
  label: string;
  queue: Question[];
  passN: number | null;
  picks: (number | null)[];
};

// Real CA written test formats (2026): under-18 provisional vs adult 18+.
export const TEST_PASS: Record<
  ExamVariant,
  { n: number; pass: number; note: string }
> = {
  teen: {
    n: 46,
    pass: 38,
    note: "Under 18: 46 questions, 38 correct to pass (83%).",
  },
  adult: {
    n: 36,
    pass: 30,
    note: "Adult 18+: 36 questions, 30 correct to pass (80%).",
  },
};

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function groupByCategory(bank: Question[]): Record<string, Question[]> {
  const map: Record<string, Question[]> = {};
  bank.forEach((q) => {
    (map[q.cat] = map[q.cat] || []).push(q);
  });
  return map;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
