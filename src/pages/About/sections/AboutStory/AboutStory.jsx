import Button from "../../../../components/Button/Button.jsx";
import HomeAbout from "../../../Home/sections/About/About.jsx";
import HomeStats from "../../../Home/sections/Statistics/Statistics.jsx";
import "./AboutStory.css";

const values = [
  {
    title: "Clarity over complexity",
    text: "We explain the stack in business language and ship the simplest system that can win.",
  },
  {
    title: "Speed with discipline",
    text: "Fast delivery without abandoning security, accessibility or maintainable architecture.",
  },
  {
    title: "Local accountability",
    text: "Egypt-based partnership with response times and context that match how companies here operate.",
  },
  {
    title: "Outcomes, not demos",
    text: "Every engagement is measured by launch readiness, operational lift or growth capacity.",
  },
];

const principles = [
  {
    label: "Discovery",
    text: "Map goals, constraints and current tools before writing a line of production code.",
  },
  {
    label: "Architecture",
    text: "Choose durable foundations — domain, hosting, data and security — then build outward.",
  },
  {
    label: "Delivery",
    text: "Ship in clear stages with demos your team can actually use and critique.",
  },
  {
    label: "Ownership",
    text: "Hand over systems your team can run — with documentation and a path for next phase.",
  },
];

export default function AboutStory() {
  return (
    <div className="about-story">
      <HomeAbout />

      <section className="about-values">
        <div className="page-container">
          <p className="section-eyebrow">How we work</p>
          <h2>Principles that shape every engagement.</h2>
          <div className="about-values-grid">
            {values.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-principles">
        <div className="page-container">
          <p className="section-eyebrow">Delivery model</p>
          <h2>From first conversation to lasting systems.</h2>
          <div className="about-principles-grid">
            {principles.map((item, index) => (
              <article key={item.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HomeStats />

      <section className="about-story-cta">
        <div className="page-container">
          <div>
            <h2>Ready to build with MAX TECH?</h2>
            <p>Tell us what you are launching or fixing — we will propose a clear first cut.</p>
          </div>
          <Button to="/contact">Start a Project →</Button>
        </div>
      </section>
    </div>
  );
}
