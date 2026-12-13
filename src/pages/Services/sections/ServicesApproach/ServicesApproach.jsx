import {
  servicesApproach,
  servicesAudience,
  servicesStats,
} from "../../../../data/services.js";
import "./ServicesApproach.css";

export default function ServicesApproach() {
  return (
    <section className="services-approach">
      <div className="page-container">
        <p className="section-eyebrow">How we engage</p>
        <h2>
          Built for businesses
          <br />
          that need systems, not slides.
        </h2>
        <p className="services-approach-lead">
          MAX TECH combines strategy and engineering in one delivery path. The
          goal is always the same: technology that removes friction, protects
          growth and stays operable after launch.
        </p>

        <div className="services-stats">
          {servicesStats.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>

        <div className="services-approach-grid">
          {servicesApproach.map((step) => (
            <article key={step.number} className="services-approach-step">
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <div className="services-audience">
          <h3>Who we build for</h3>
          <div className="services-audience-grid">
            {servicesAudience.map((item) => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
