import { Link } from "react-router-dom";
import { services } from "../../../../data/services.js";
import Button from "../../../../components/Button/Button.jsx";
import "./ServicesDetail.css";

export default function ServicesDetail() {
  return (
    <section className="services-detail">
      <div className="page-container">
        <p className="section-eyebrow">Deep dive</p>
        <h2>
          Every capability,
          <br />
          fully scoped.
        </h2>
        <p className="services-detail-lead">
          Each service line below includes the problem we solve, what we deliver,
          the stack we work with and the outcomes teams should expect.
        </p>

        <div className="services-detail-list">
          {services.map((service) => (
            <article
              key={service.id}
              id={`${service.id}-detail`}
              className="services-detail-card"
            >
              <header className="services-detail-header">
                <span className="services-detail-number">{service.number}</span>
                <div>
                  <p className="services-detail-eyebrow">{service.eyebrow}</p>
                  <h3>{service.title}</h3>
                </div>
              </header>

              <p className="services-detail-long">{service.longDescription}</p>
              <p className="services-detail-focus">{service.focus}</p>

              <div className="services-detail-grid">
                <div>
                  <h4>What we deliver</h4>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4>Technologies</h4>
                  <ul className="services-detail-tech">
                    {service.technologies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h4>Outcomes</h4>
                  <ul>
                    {service.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="services-detail-footer">
                <p>
                  <strong>Ideal for:</strong> {service.idealFor}
                </p>
                {service.href ? (
                  <Button to={service.href}>Search Domain →</Button>
                ) : (
                  <Button to="/contact">Discuss {service.title} →</Button>
                )}
                <Link className="services-detail-top" to={`#${service.id}`}>
                  Back to overview
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
