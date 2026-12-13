import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-page-hero">
      <div className="page-container">
        <p className="section-eyebrow">About</p>
        <h1>
          A technology partner
          <br />
          with a point of view.
        </h1>
        <p className="about-page-hero-text">
          MAX TECH helps Egyptian businesses build fast websites, intelligent automation and
          custom systems — with the operational discipline of a full tech department.
        </p>
        <div className="about-page-hero-meta">
          <div>
            <strong>Egypt-first</strong>
            <span>Local context, global-grade engineering</span>
          </div>
          <div>
            <strong>Full stack</strong>
            <span>Domain to AI — one accountable partner</span>
          </div>
          <div>
            <strong>Outcome-led</strong>
            <span>Speed, clarity and measurable growth</span>
          </div>
        </div>
      </div>
    </section>
  );
}
