import { useRef } from "react";
import { projects } from "../../../../data/projects.js";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import "./Projects.css";

registerGsap();

export default function Projects() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || window.innerWidth < 992) {
        return;
      }

      const track = sectionRef.current.querySelector(".projects-track");
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 80),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1800",
          scrub: 1,
          pin: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="projects-section" id="projects">
      <div className="page-container projects-heading">
        <p className="section-eyebrow">Selected work</p>
        <h2>Projects that move businesses forward.</h2>
      </div>
      <div className="projects-track">
        {projects.map((project) => (
          <article key={project.name} className="project-card" data-cursor="card">
            <div className="project-image">
              <img src={project.image} alt={project.name} loading="lazy" />
            </div>
            <div className="project-copy">
              <span>{project.industry}</span>
              <h3>{project.name}</h3>
              <p>{project.services}</p>
              <p>{project.description}</p>
              {project.results?.length ? (
                <ul className="project-results">
                  {project.results.slice(0, 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              <em>→</em>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
