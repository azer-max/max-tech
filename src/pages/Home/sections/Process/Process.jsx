import { useRef } from "react";
import { processSteps } from "../../../../data/process.js";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./Process.css";

registerGsap();

export default function Process() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      gsap.fromTo(
        ".process-line-progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 40%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray(".process-step").forEach((step) => {
        gsap.from(step, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "maxtech",
          scrollTrigger: {
            trigger: step,
            start: "top 82%",
            toggleClass: { targets: step, className: "is-active" },
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="process-section">
      <div className="page-container">
        <p className="section-eyebrow">How we work</p>
        <h2>
          From idea
          <br />
          to impact.
        </h2>
        <div className="process-line">
          <span className="process-line-progress" />
        </div>
        <div className="process-grid">
          {processSteps.map((step) => (
            <article key={step.number} className="process-step">
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
