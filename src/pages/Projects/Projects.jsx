import ProjectsHero from "./sections/ProjectsHero/ProjectsHero.jsx";
import ProjectsGallery from "./sections/ProjectsGallery/ProjectsGallery.jsx";
import "./Projects.css";

export default function Projects() {
  return (
    <div className="projects-page">
      <ProjectsHero />
      <ProjectsGallery />
    </div>
  );
}
