import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import { mission, vision } from "../../../../data/about.js";
import visionGif from "../../../../assets/images/icons/vision.webp";
import missionGif from "../../../../assets/images/icons/mission.webp";
import PurposeFlipCard from "./PurposeFlipCard/PurposeFlipCard.jsx";
import "./About.css";

export default function About() {
  return (
    <BackgroundSystem variant="navy" className="about-section" id="about">
      <div className="page-container about-grid">
        <div>
          <p className="section-eyebrow">About MAX TECH</p>
          <h2>
            Technology built
            <br />
            around your business.
          </h2>
          <p>
            We combine strategy, engineering and emerging technologies to create
            digital products and systems that solve real business problems.
          </p>
        </div>
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="Architectural technology structure"
            loading="lazy"
          />
          <span className="about-overlay" aria-hidden="true" />
        </div>
      </div>

      <div className="page-container about-purpose">
        <PurposeFlipCard
          eyebrow="Vision"
          title="Max Tech Vision"
          description={vision}
          gifSrc={visionGif}
          gifAlt="Animated vision icon"
        />
        <PurposeFlipCard
          eyebrow="Mission"
          title="Max Tech Mission"
          description={mission}
          gifSrc={missionGif}
          gifAlt="Animated mission icon"
        />
      </div>
    </BackgroundSystem>
  );
}
