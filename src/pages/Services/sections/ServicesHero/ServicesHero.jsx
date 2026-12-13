import Button from "../../../../components/Button/Button.jsx";
import "./ServicesHero.css";

export default function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="page-container">
        <p className="section-eyebrow">Services</p>
        <h1>
          Digital systems
          <br />
          with commercial intent.
        </h1>
        <p>
          From the first domain to finished products, MAX TECH designs and builds
          the technology businesses need to operate, sell, scale and stay secure.
          Nine connected service lines — web, mobile, AI, custom software, cloud,
          cybersecurity, commerce, transformation and hosting — delivered as one
          coherent capability set.
        </p>
        <div className="services-hero-actions">
          <Button href="#capabilities">Explore capabilities</Button>
          <Button to="/contact" variant="ghost">
            Talk to us →
          </Button>
        </div>
      </div>
    </section>
  );
}
