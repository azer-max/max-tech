import Button from "../../../../components/Button/Button.jsx";
import "./ServicesCTA.css";

export default function ServicesCTA() {
  return (
    <section className="services-cta">
      <div className="page-container">
        <div className="services-cta-panel">
          <p className="section-eyebrow">Next step</p>
          <h2>
            Tell us what you need
            <br />
            to build next.
          </h2>
          <p>
            Whether you need a full product, a single capability, or a roadmap
            across web, mobile, AI and infrastructure — we can scope the right
            engagement and start with a clear delivery plan.
          </p>
          <div className="services-cta-actions">
            <Button to="/contact">Start a Project →</Button>
            <Button to="/domain-search" variant="ghost">
              Search Domain
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
