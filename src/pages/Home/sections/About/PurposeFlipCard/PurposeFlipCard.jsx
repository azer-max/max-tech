import { useId, useState } from "react";
import "./PurposeFlipCard.css";

export default function PurposeFlipCard({
  eyebrow,
  title,
  description,
  gifSrc,
  gifAlt,
}) {
  const [flipped, setFlipped] = useState(false);
  const panelId = useId();

  function toggle() {
    setFlipped((value) => !value);
  }

  function onKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  }

  return (
    <article
      className={`purpose-flip ${flipped ? "is-flipped" : ""}`}
      role="button"
      tabIndex={0}
      aria-expanded={flipped}
      aria-controls={panelId}
      onClick={toggle}
      onKeyDown={onKeyDown}
    >
      <div className="purpose-flip-front" aria-hidden={flipped}>
        <div className="purpose-flip-head">
          <img className="purpose-flip-icon" src={gifSrc} alt={gifAlt} decoding="async" />
          <div>
            <p className="section-eyebrow">{eyebrow}</p>
            <h3>{title}</h3>
          </div>
        </div>
        <span className="purpose-flip-hint">Click to flip</span>
      </div>

      <div className="purpose-flip-back" id={panelId} aria-hidden={!flipped}>
        <p className="section-eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
