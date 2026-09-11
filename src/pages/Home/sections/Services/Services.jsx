import { useRef } from "react";
import { Link } from "react-router-dom";
import { services } from "../../../../data/services.js";
import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./Services.css";

registerGsap();

export default function Services() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      gsap.from(".service-card", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "maxtech",
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <BackgroundSystem variant="navy grid" className="services-section" id="services">
      <div ref={sectionRef} className="page-container">
        <p className="section-eyebrow">Capabilities</p>
        <h2>What we do</h2>

        <div className="services-grid">
          {services.map((service, index) => {
            const Card = service.href ? Link : "article";

            return (
              <Card
                key={service.title}
                className={`service-card service-card-${index + 1}`}
                to={service.href}
                data-cursor="card"
              >
                <div className="service-card-grad" aria-hidden="true" />
                <div className="service-card-sheen" aria-hidden="true" />
                <div className="service-card-top">
                  <span className="service-card-idx">{service.number}</span>
                  <span className="service-card-chip">
                    {service.href ? "Domain" : "Capability"}
                  </span>
                </div>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </BackgroundSystem>
  );
}
