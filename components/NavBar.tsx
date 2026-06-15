export default function NavBar() {
  return (
    <>
      <div className="eyebrow">California · Class C · Regular License</div>
      <h1>
        Study the <span className="hl">rules of the road</span>, then pass on the
        first try.
      </h1>
      <p className="hero-sub">
        A focused practice bank for the California DMV written knowledge test — one
        question at a time, with a plain-English reason behind every answer.
      </p>
      <div className="centerline" style={{ maxWidth: 340, marginTop: 8 }} />
      <div className="hero-meta">
        <div className="stat">
          <span className="n">460</span>
          <span className="l">Questions</span>
        </div>
        <div className="stat">
          <span className="n">25</span>
          <span className="l">Topics</span>
        </div>
        <div className="stat">
          <span className="n">3</span>
          <span className="l">Choices each</span>
        </div>
      </div>
    </>
  );
}
