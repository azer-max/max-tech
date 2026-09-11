import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../../../components/Button/Button.jsx";
import { submitDomainRegistration } from "../../../../lib/domainApi.js";
import "./RegisterForm.css";

export default function RegisterForm({ domain }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("loading");

    try {
      const result = await submitDomainRegistration({
        domain,
        name: form.get("name"),
        email: form.get("email"),
        company: form.get("company"),
        phone: form.get("phone"),
      });
      setStatus("ready");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <section className="register-form-section">
      <div className="page-container">
        <form className="register-form" onSubmit={onSubmit}>
          <label>
            Full name
            <input name="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Company
            <input name="company" />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" />
          </label>
          <Button type="submit" disabled={status === "loading" || !domain}>
            {status === "loading" ? "Preparing checkout" : "Continue to registration"}
          </Button>
          {!domain ? (
            <p>
              No domain selected. <Link to="/domain-search">Search first</Link>
            </p>
          ) : null}
          {message ? <p className={`register-form-message is-${status}`}>{message}</p> : null}
        </form>
      </div>
    </section>
  );
}
