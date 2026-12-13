import AboutHero from "./sections/AboutHero/AboutHero.jsx";
import AboutStory from "./sections/AboutStory/AboutStory.jsx";
import MaxMeaning from "../Home/sections/MaxMeaning/MaxMeaning.jsx";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <AboutHero />
      <MaxMeaning />
      <AboutStory />
    </div>
  );
}
