import { useState } from "react";
import Button from "../../../../components/Button/Button.jsx";
import "./ContactForm.css";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="contact-form-section">
      <div className="page-container contact-form-grid">
        <form onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Project
            <textarea name="message" rows="5" required />
          </label>
          <Button type="submit">Start a Project →</Button>
          {sent ? <p className="contact-form-success">Thank you. We will be in touch shortly.</p> : null}
        </form>
        <aside>
          <p>Prefer to secure the name first?</p>
          <Button to="/domain-search" variant="secondary">
            Search Your Domain →
          </Button>
        </aside>
      </div>
    </section>
  );
}
