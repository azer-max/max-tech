import { useRef } from "react";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./Statistics.css";

registerGsap();

const stats = [
  { value: 50, suffix: "+", label: "Projects", decimals: 0 },
  { value: 25, suffix: "+", label: "Technologies", decimals: 0 },
  { value: 12, suffix: "+", label: "Industries", decimals: 0 },
  { value: 99.9, suffix: "%", label: "Uptime", decimals: 1 },
];

function formatStat(value, decimals, suffix) {
  const rounded =
    decimals > 0 ? Number(value).toFixed(decimals) : String(Math.round(value));
  return `${rounded}${suffix}`;
}

export default function Statistics() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const nodes = sectionRef.current?.querySelectorAll("[data-count]");
      if (!nodes?.length) {
        return;
      }

      if (prefersReducedMotion()) {
        nodes.forEach((node) => {
          node.textContent = formatStat(
            Number(node.dataset.count),
            Number(node.dataset.decimals || 0),
            node.dataset.suffix || ""
          );
        });
        return;
      }

      nodes.forEach((node) => {
        const target = Number(node.dataset.count);
        const decimals = Number(node.dataset.decimals || 0);
        const suffix = node.dataset.suffix || "";
        const counter = { value: 0 };

        gsap.fromTo(
          counter,
          { value: 0 },
          {
            value: target,
            duration: 1.35,
            ease: "maxtech",
            scrollTrigger: {
              trigger: node,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              node.textContent = formatStat(counter.value, decimals, suffix);
            },
            onComplete: () => {
              node.textContent = formatStat(target, decimals, suffix);
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="statistics-section">
      <div className="page-container statistics-grid">
        {stats.map((item) => (
          <article key={item.label}>
            <strong
              data-count={item.value}
              data-suffix={item.suffix}
              data-decimals={item.decimals}
            >
              {formatStat(item.value, item.decimals, item.suffix)}
            </strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
