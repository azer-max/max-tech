import "./RegisterHero.css";

export default function RegisterHero({ domain }) {
  return (
    <section className="register-hero">
      <div className="page-container">
        <p className="section-eyebrow">Continue registration</p>
        <h1>{domain || "Choose a domain"}</h1>
        <p>Complete your details and we will take this into registrar checkout.</p>
      </div>
    </section>
  );
}
