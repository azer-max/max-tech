import DomainSearchBox from "../../../../components/DomainSearchBox/DomainSearchBox.jsx";
import NetworkCanvas from "../../../../components/NetworkCanvas/NetworkCanvas.jsx";
import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import "./DomainSearchSection.css";

const extensions = [".COM", ".AI", ".TECH", ".IO", ".APP"];

export default function DomainSearchSection() {
  return (
    <BackgroundSystem variant="midnight" className="domain-section" id="domain-search">
      <NetworkCanvas className="domain-section-network" density={28} />
      <div className="page-container domain-section-inner">
        <p className="section-eyebrow">Your digital address</p>
        <h2>
          Your name.
          <br />
          Your domain.
          <br />
          Your digital identity.
        </h2>
        <div className="domain-section-orbit">
          {extensions.map((item) => (
            <span key={item}>{item}</span>
          ))}
          <DomainSearchBox compact inputId="home-domain-query" />
        </div>
      </div>
    </BackgroundSystem>
  );
}
