import { useRef } from "react";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./Statistics.css";

registerGsap();

const stats = [
  { value: 50, suffix: "+", label: "Projects" },
  { value: 20, suffix: "+", label: "Technologies" },
  { value: 10, suffix: "+", label: "Industries" },
  { value: 99, suffix: "%", label: "Commitment" },
];

export default function Statistics() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      sectionRef.current.querySelectorAll("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.2,
          ease: "maxtech",
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
          },
          onUpdate: () => {
            node.textContent = `${Math.round(counter.value)}${node.dataset.suffix}`;
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="statistics-section">
      <div className="page-container statistics-grid">
        {stats.map((item) => (
          <article key={item.label}>
            <strong data-count={item.value} data-suffix={item.suffix}>
              {item.value}
              {item.suffix}
            </strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
