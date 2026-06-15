import Link from "next/link";
import NavBar from "@/components/NavBar";

export default function Home() {
  return (
    <section className="screen hero">
      <NavBar />

      <div className="section-head">
        <h2>Ready to practice?</h2>
        <span className="hint">mock exam</span>
      </div>
      <div className="modes">
        <Link href="/quiz" className="mode feature">
          <span className="badge">Mock</span>
          <span className="tag">Exam simulation</span>
          <span className="t">Start Mock Exam</span>
          <span className="d">
            A full run that mirrors the real DMV test. Choose your exam length,
            then get a pass/fail verdict at the end.
          </span>
        </Link>
      </div>
    </section>
  );
}
