import Button from "../../../../components/Button/Button.jsx";
import { solutionPillars, solutions } from "../../../../data/solutions.js";
import "./SolutionsList.css";

export default function SolutionsList() {
  return (
    <section className="solutions-list">
      <div className="page-container">
        <div className="solutions-intro">
          <p className="section-eyebrow">How we partner</p>
          <h2>Three ways MAX TECH moves with your company.</h2>
          <p>
            Whether you are launching, stabilizing operations or preparing to scale, each
            path is a complete engagement — not a disconnected service menu.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((item) => (
            <article key={item.id} className="solutions-card">
              <div className="solutions-card-top">
                <span>{item.number}</span>
                {item.icon ? (
                  <img
                    className="solutions-card-icon"
                    src={item.icon}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </div>
              <p className="section-eyebrow">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="solutions-outcome">{item.outcome}</p>
            </article>
          ))}
        </div>

        <div className="solutions-pillars">
          {solutionPillars.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="solutions-cta">
          <div>
            <h3>Not sure which path fits?</h3>
            <p>Tell us where the business is today — we will recommend the right starting cut.</p>
          </div>
          <Button to="/contact">Start a Project →</Button>
        </div>
      </div>
    </section>
  );
}
