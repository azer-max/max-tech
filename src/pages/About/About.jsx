import AboutHero from "./sections/AboutHero/AboutHero.jsx";
import AboutStory from "./sections/AboutStory/AboutStory.jsx";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <AboutHero />
      <AboutStory />
    </div>
  );
}
