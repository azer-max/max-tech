import { useState } from "react";
import Button from "../../../../components/Button/Button.jsx";
import "./ContactForm.css";

const contactFacts = [
  {
    title: "Response time",
    text: "Most project inquiries receive a first reply within one business day.",
  },
  {
    title: "What to send",
    text: "Goals, timeline, current stack and any domain or product constraints you already know.",
  },
  {
    title: "Engagements",
    text: "Launch builds, operations systems, AI automation, cloud and domain identity.",
  },
];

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
          <p className="section-eyebrow">Project intake</p>
          <h2>Tell us what you want to build.</h2>
          <label>
            Name
            <input name="name" required placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required placeholder="you@company.com" />
          </label>
          <label>
            Company
            <input name="company" placeholder="Business name" />
          </label>
          <label>
            Project
            <textarea
              name="message"
              rows="5"
              required
              placeholder="What are you launching or fixing? Timeline? Budget range?"
            />
          </label>
          <Button type="submit">Start a Project →</Button>
          {sent ? (
            <p className="contact-form-success">Thank you. We will be in touch shortly.</p>
          ) : null}
        </form>

        <aside className="contact-aside">
          <div className="contact-aside-block">
            <h3>Prefer to secure the name first?</h3>
            <p>Check domain availability, then come back with the shortlist.</p>
            <Button to="/domain-search" variant="secondary">
              Search Your Domain →
            </Button>
          </div>

          <ul className="contact-facts">
            {contactFacts.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
