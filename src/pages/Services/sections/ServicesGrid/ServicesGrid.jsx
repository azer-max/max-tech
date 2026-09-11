import { useRef } from "react";
import { Link } from "react-router-dom";
import { services } from "../../../../data/services.js";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./ServicesGrid.css";

registerGsap();

export default function ServicesGrid() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      gsap.from(".services-list-card", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "maxtech",
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: ".services-list",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="services-list-section" id="capabilities">
      <div className="page-container">
        <p className="section-eyebrow">Capabilities</p>
        <h2>What we do</h2>
        <p className="services-list-lead">
          Nine service lines covering the full digital stack. Open any capability
          below for deliverables, technologies, outcomes and ideal use cases.
        </p>

        <div className="services-list">
          {services.map((service) => (
            <a
              key={service.id}
              id={service.id}
              className="services-list-card"
              href={`#${service.id}-detail`}
              data-cursor="card"
            >
              <span>{service.number}</span>
              <div>
                <p className="services-list-eyebrow">{service.eyebrow}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="services-list-more">Read full scope →</span>
              </div>
            </a>
          ))}
        </div>

        <p className="services-list-note">
          Looking for domain search only?{" "}
          <Link to="/domain-search">Go to Domain & Hosting →</Link>
        </p>
      </div>
    </section>
  );
}
