import { projects } from "../../../../data/projects.js";
import "./ProjectsGallery.css";

export default function ProjectsGallery() {
  return (
    <section className="projects-gallery">
      <div className="page-container">
        {projects.map((project) => (
          <article key={project.name}>
            <img src={project.image} alt={project.name} loading="lazy" />
            <div>
              <span>{project.industry}</span>
              <h2>{project.name}</h2>
              <p>{project.services}</p>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
