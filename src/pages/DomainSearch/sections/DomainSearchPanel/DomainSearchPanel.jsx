import DomainSearchBox from "../../../../components/DomainSearchBox/DomainSearchBox.jsx";
import "./DomainSearchPanel.css";

export default function DomainSearchPanel({ initialQuery }) {
  return (
    <section className="domain-page-panel">
      <div className="page-container">
        <DomainSearchBox
          key={initialQuery || "domain-search"}
          heading="Find your perfect domain"
          supporting="Check domain availability and find the right digital address for your business."
          initialQuery={initialQuery}
          autoSearch={Boolean(initialQuery)}
          inputId="domain-page-query"
        />
      </div>
    </section>
  );
}
