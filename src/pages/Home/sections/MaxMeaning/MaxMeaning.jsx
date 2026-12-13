import { useRef } from "react";
import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import { maxMeaning } from "../../../../data/about.js";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./MaxMeaning.css";

registerGsap();

export default function MaxMeaning() {
  const rootRef = useRef(null);
  const pinRef = useRef(null);
  const reduced = typeof window !== "undefined" && prefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      const cards = gsap.utils.toArray(".max-meaning-item");
      const steps = gsap.utils.toArray(".max-meaning-step");
      const progressFill = rootRef.current?.querySelector(".max-meaning-progress-fill");
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        let current = -1;

        function setActive(index) {
          if (index === current) {
            return;
          }
          current = index;
          cards.forEach((card, i) => {
            card.classList.toggle("is-active", i === index);
            card.setAttribute("aria-pressed", i === index ? "true" : "false");
          });
          steps.forEach((step, i) => {
            step.classList.toggle("is-active", i === index);
          });
        }

        gsap.set(cards, { autoAlpha: 0.28, y: 18, scale: 0.96 });
        setActive(0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const step = Math.min(
                cards.length - 1,
                Math.floor(self.progress * cards.length * 0.999)
              );
              setActive(step);
              if (progressFill) {
                progressFill.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        cards.forEach((card, index) => {
          const openAt = index * 2;
          const closeAt = openAt + 1;
          const isLast = index === cards.length - 1;

          tl.to(card, { autoAlpha: 1, y: 0, scale: 1, duration: 1 }, openAt);

          cards.forEach((other, otherIndex) => {
            if (otherIndex === index) {
              return;
            }
            tl.to(other, { autoAlpha: 0.22, y: 12, scale: 0.96, duration: 1 }, openAt);
          });

          if (!isLast) {
            tl.to(card, { autoAlpha: 0.22, y: -10, scale: 0.96, duration: 1 }, closeAt);
          } else {
            tl.to(card, { autoAlpha: 1, duration: 0.8 }, closeAt);
          }
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      mm.add("(max-width: 768px)", () => {
        gsap.set(cards, { clearProps: "opacity,visibility,transform" });
        cards.forEach((card, index) => {
          card.classList.add("is-active");
          card.setAttribute("aria-pressed", "true");
          if (steps[index]) {
            steps[index].classList.add("is-active");
          }
        });
        if (progressFill) {
          progressFill.style.transform = "scaleX(1)";
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className={reduced ? "is-reduced-motion" : ""}>
      <div ref={pinRef}>
        <BackgroundSystem
          variant="midnight lines"
          className="max-meaning-section"
          id="max-meaning"
        >
          <div className="page-container max-meaning-shell">
            <div className="max-meaning-copy">
              <p className="section-eyebrow">The meaning behind MAX</p>
              <h2>
                Built into
                <br />
                every letter.
              </h2>
              <p>
                MAX is not a label. It is the operating system behind every product we ship —
                speed, intelligence, and an uncompromising standard of delivery.
              </p>
            </div>

            <div className="max-meaning-stage" aria-label="Meaning of MAX">
              <span className="max-meaning-beam" aria-hidden="true" />

              <ul className="max-meaning-rail">
                {maxMeaning.map((item, index) => (
                  <li key={item.letter}>
                    <div
                      className={`max-meaning-item ${index === 0 ? "is-active" : ""}`}
                      role="group"
                      aria-label={`${item.letter} — ${item.title}`}
                      aria-pressed={index === 0 ? "true" : "false"}
                    >
                      <span className="max-meaning-letter-wrap" aria-hidden="true">
                        <span className="max-meaning-letter-glow" />
                        <span className="max-meaning-letter">{item.letter}</span>
                      </span>

                      <span className="max-meaning-item-copy">
                        <span className="max-meaning-index">0{index + 1}</span>
                        <strong>{item.title}</strong>
                        <span className="max-meaning-desc">{item.description}</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="max-meaning-progress" aria-hidden="true">
              <div className="max-meaning-progress-track">
                <span className="max-meaning-progress-fill" />
              </div>
              <div className="max-meaning-steps">
                {maxMeaning.map((item, index) => (
                  <span
                    key={item.letter}
                    className={`max-meaning-step ${index === 0 ? "is-active" : ""}`}
                  >
                    {item.letter}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </BackgroundSystem>
      </div>
    </div>
  );
}
