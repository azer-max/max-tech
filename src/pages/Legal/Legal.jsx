import "./Legal.css";

const copy = {
  privacy: {
    title: "Privacy",
    text: "MAX TECH collects only the information needed to respond to project and domain enquiries. Domain search requests are processed through our backend and are never sent to a registrar from the browser.",
  },
  terms: {
    title: "Terms",
    text: "Domain availability is checked through live registry data. Catalog pricing is shown until a registrar account is connected. Registration is completed after checkout is linked to the chosen provider.",
  },
};

export default function Legal({ type }) {
  const page = copy[type];

  return (
    <section className="legal-page">
      <div className="page-container">
        <p className="section-eyebrow">MAX TECH</p>
        <h1>{page.title}</h1>
        <p>{page.text}</p>
      </div>
    </section>
  );
}
