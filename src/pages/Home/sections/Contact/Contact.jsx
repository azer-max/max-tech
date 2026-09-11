import Button from "../../../../components/Button/Button.jsx";
import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import "./Contact.css";

export default function Contact() {
  return (
    <BackgroundSystem variant="navy grid" className="contact-section" id="contact">
      <div className="page-container contact-inner">
        <p className="section-eyebrow">Next step</p>
        <h2>
          Let's build
          <br />
          what's next.
        </h2>
        <p>
          Have an idea, a business challenge or a technology project? Let's turn
          it into something real.
        </p>
        <div className="contact-actions">
          <Button to="/contact">Start a Project →</Button>
          <Button to="/domain-search" variant="secondary">
            Search Your Domain →
          </Button>
        </div>
      </div>
    </BackgroundSystem>
  );
}
