import { projects } from "../../../../data/projects.js";
import "./ProjectsGallery.css";

export default function ProjectsGallery() {
  return (
    <section className="projects-gallery">
      <div className="page-container">
        <div className="projects-gallery-intro">
          <p className="section-eyebrow">Selected work</p>
          <h2>Proof in the build.</h2>
          <p>
            A sample of platforms and systems MAX TECH designs for growth — commerce, AI,
            enterprise operations, mobile and cloud.
          </p>
        </div>

        <div className="projects-gallery-grid">
          {projects.map((project) => (
            <article key={project.name} className="projects-card">
              <img src={project.image} alt={project.name} loading="lazy" />
              <div className="projects-card-body">
                <span>{project.industry}</span>
                <h3>{project.name}</h3>
                <p className="projects-card-services">{project.services}</p>
                <p>{project.description}</p>
                {project.results?.length ? (
                  <ul className="projects-card-results">
                    {project.results.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
