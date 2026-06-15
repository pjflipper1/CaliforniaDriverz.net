import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="screen about-page">
      <div className="eyebrow">About</div>
      <h1 className="page-heading">
        Practice for the California <span className="hl">Class C</span> written test
      </h1>
      <p className="page-lead">
        California Driverz is a focused study tool for the DMV knowledge test. We
        built it for learners who want clear questions, plain-English explanations,
        and a mock exam that mirrors the real thing.
      </p>
      <div className="centerline page-line" />

      <div className="about-blocks">
        <div className="about-block">
          <h2>What we offer</h2>
          <p>
            A 460-question practice bank drawn from the California Driver Handbook,
            organized by topic. Run a full mock exam, review your misses, and study
            one rule at a time.
          </p>
        </div>
        <div className="about-block">
          <h2>Who it&rsquo;s for</h2>
          <p>
            Teen drivers preparing for a provisional permit, adults taking the Class C
            test for the first time, and anyone who wants a refresher before renewing
            or re-testing.
          </p>
        </div>
        <div className="about-block">
          <h2>Not affiliated with the DMV</h2>
          <p>
            This is an independent practice site. Always confirm current rules at{" "}
            <a href="https://dmv.ca.gov" target="_blank" rel="noopener noreferrer">
              dmv.ca.gov
            </a>{" "}
            before your appointment.
          </p>
        </div>
      </div>

      <div className="about-cta">
        <Link href="/quiz" className="btn btn-primary">
          Start practicing
        </Link>
        <Link href="/blog" className="btn btn-ghost">
          Read the blog
        </Link>
      </div>
    </section>
  );
}
