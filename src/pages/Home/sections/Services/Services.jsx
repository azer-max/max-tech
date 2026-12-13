import { useRef } from "react";
import { services } from "../../../../data/services.js";
import ServiceCard from "../../../../components/ServiceCard/ServiceCard.jsx";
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
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              to={service.href || `/services#${service.id}`}
            />
          ))}
        </div>
      </div>
    </BackgroundSystem>
  );
}
