import { technologyNodes } from "../../../../data/technology.js";
import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import "./Technology.css";

export default function Technology() {
  return (
    <BackgroundSystem variant="midnight lines" className="technology-section">
      <div className="page-container">
        <p className="section-eyebrow">Connected systems</p>
        <h2>Technology without limits.</h2>
        <div className="technology-stage">
          <div className="technology-ring-wrap">
            <nav
              className="technology-ring"
              style={{ "--n": technologyNodes.length }}
              aria-label="Technology systems"
            >
              <span className="technology-halo" aria-hidden="true" />
              <ul className="technology-orbit">
                {technologyNodes.map((node, index) => (
                  <li
                    key={node.id}
                    className="technology-seat"
                    style={{ "--i": index }}
                  >
                    <a className="technology-chip" href="/services">
                      {node.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="technology-mark">
                <b>MAX</b>
                <span>TECH</span>
              </div>
            </nav>
          </div>
          <p className="technology-note">Hover the ring to pause the orbit</p>
        </div>
      </div>
    </BackgroundSystem>
  );
}
