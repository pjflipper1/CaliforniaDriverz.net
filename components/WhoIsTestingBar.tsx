"use client";

import { TEST_PASS, type ExamVariant } from "@/lib/quiz";

type WhoIsTestingBarProps = {
  examVariant: ExamVariant;
  onVariantChange: (variant: ExamVariant) => void;
};

export default function WhoIsTestingBar({
  examVariant,
  onVariantChange,
}: WhoIsTestingBarProps) {
  const variant = TEST_PASS[examVariant];

  return (
    <div className="sidebar-card">
      <div className="sidebar-label">Who&rsquo;s testing?</div>
      <div className="exam-opts">
        <button
          className="pill"
          aria-pressed={examVariant === "teen"}
          onClick={() => onVariantChange("teen")}
        >
          Under 18
        </button>
        <button
          className="pill"
          aria-pressed={examVariant === "adult"}
          onClick={() => onVariantChange("adult")}
        >
          Adult 18+
        </button>
      </div>
      <p className="sidebar-note">{variant.note}</p>
    </div>
  );
}
