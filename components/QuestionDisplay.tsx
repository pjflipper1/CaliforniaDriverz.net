"use client";

import { LETTERS, type Question } from "@/lib/quiz";

type QuestionDisplayProps = {
  question: Question;
  picked: number | null | undefined;
  isLast: boolean;
  onChoose: (index: number) => void;
  onAdvance: () => void;
};

export default function QuestionDisplay({
  question,
  picked,
  isLast,
  onChoose,
  onAdvance,
}: QuestionDisplayProps) {
  const answered = picked !== null && picked !== undefined;
  const isRight = picked === question.answer;

  return (
    <div className="qcard">
      <div className="qcat">{question.cat}</div>
      <div className="qtext">{question.q}</div>
      <div className="opts">
        {question.options.map((option, i) => {
          let cls = "opt";
          if (answered) {
            if (i === question.answer) cls += " correct";
            else if (i === picked) cls += " wrong";
            else cls += " dim";
          }
          return (
            <button
              key={i}
              className={cls}
              disabled={answered}
              onClick={() => onChoose(i)}
            >
              <span className="mk">{LETTERS[i]}</span>
              <span className="ot">{option}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={"explain" + (isRight ? "" : " miss")}>
          <span className="lab">
            {isRight ? "Correct" : "The answer is " + LETTERS[question.answer]}
          </span>
          {question.why}
        </div>
      )}

      <div className="qfoot">
        <span className="kbd-hint">
          <kbd>1</kbd>
          <kbd>2</kbd>
          <kbd>3</kbd> to answer
          {!isLast && (
            <>
              {" "}
              · <kbd>↵</kbd> next
            </>
          )}
        </span>
        {!isLast && (
          <button className="btn btn-primary" disabled={!answered} onClick={onAdvance}>
            Next question →
          </button>
        )}
      </div>
    </div>
  );
}
