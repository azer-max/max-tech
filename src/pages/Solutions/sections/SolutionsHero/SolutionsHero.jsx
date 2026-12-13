import Button from "../../../../components/Button/Button.jsx";
import "./SolutionsHero.css";

export default function SolutionsHero() {
  return (
    <section className="solutions-hero">
      <div className="page-container">
        <p className="section-eyebrow">Solutions</p>
        <h1>
          Built for the
          <br />
          way companies grow.
        </h1>
        <p className="solutions-hero-text">
          From first digital footprint to enterprise-grade systems — MAX TECH designs the path,
          then builds the stack that carries it.
        </p>
        <div className="solutions-hero-actions">
          <Button to="/contact">Talk to MAX TECH →</Button>
          <Button to="/services" variant="secondary">
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
}
