import Button from "../../../../components/Button/Button.jsx";
import "./ProjectsHero.css";

export default function ProjectsHero() {
  return (
    <section className="projects-page-hero">
      <div className="page-container">
        <p className="section-eyebrow">Projects</p>
        <h1>
          Work with
          <br />
          lasting structure.
        </h1>
        <p className="projects-page-hero-text">
          Selected builds across commerce, AI, enterprise systems, mobile and cloud — designed
          for real operations, not demos.
        </p>
        <Button to="/contact">Start a similar project →</Button>
      </div>
    </section>
  );
}
