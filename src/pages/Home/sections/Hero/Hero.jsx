import { useRef } from "react";
import Button from "../../../../components/Button/Button.jsx";
import DomainSearchBox from "../../../../components/DomainSearchBox/DomainSearchBox.jsx";
import NetworkCanvas from "../../../../components/NetworkCanvas/NetworkCanvas.jsx";
import MaxTechLogo from "../../../../components/MaxTechLogo/MaxTechLogo.jsx";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./Hero.css";

registerGsap();

export default function Hero() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      gsap.from(".hero-copy > *", {
        y: 28,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        delay: 0.15,
        clearProps: "opacity,transform",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="hero-section" id="hero">
      <NetworkCanvas density={48} />
      <div className="page-container hero-grid">
        <div className="hero-copy">
          <p className="section-eyebrow">MAX TECH Digital Solutions</p>
          <h1>
            Maximum Technology.
            <br />
            Maximum Impact.
          </h1>
          <p className="hero-support">Building the technology behind tomorrow.</p>
          <p className="hero-text">
            We design, build and scale intelligent digital solutions that help
            businesses move faster, operate smarter and grow with confidence.
          </p>
          <div className="hero-actions">
            <Button to="/contact">Start a Project →</Button>
            <Button to="/solutions" variant="secondary">
              Explore Solutions
            </Button>
          </div>

          <div className="hero-domain">
            <p className="hero-domain-label">Quick domain check</p>
            <DomainSearchBox compact redirectOnSearch inputId="hero-domain-query" />
          </div>
        </div>
        <div className="hero-brand">
          <MaxTechLogo className="hero-brand-logo" title="MAX TECH network logo" />
        </div>
      </div>
    </section>
  );
}
