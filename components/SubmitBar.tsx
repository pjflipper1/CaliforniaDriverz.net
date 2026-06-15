"use client";

import { useState } from "react";

type SubmitBarProps = {
  onSubmit: (text: string) => void;
};

export default function SubmitBar({ onSubmit }: SubmitBarProps) {
  const [text, setText] = useState("");
  const canSubmit = text.trim().length > 0;

  return (
    <div className="sidebar-card">
      <div className="sidebar-label">Submit</div>
      <label className="sidebar-input-label" htmlFor="quiz-submit-text">
        Enter your response
      </label>
      <input
        id="quiz-submit-text"
        className="sidebar-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />
      <button
        className="btn btn-primary sidebar-submit"
        disabled={!canSubmit}
        onClick={() => onSubmit(text.trim())}
      >
        Submit
      </button>
    </div>
  );
}
