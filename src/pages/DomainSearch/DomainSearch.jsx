import { useSearchParams } from "react-router-dom";
import DomainSearchHero from "./sections/DomainSearchHero/DomainSearchHero.jsx";
import DomainSearchPanel from "./sections/DomainSearchPanel/DomainSearchPanel.jsx";
import "./DomainSearch.css";

export default function DomainSearch() {
  const [params] = useSearchParams();

  return (
    <div className="domain-search-page">
      <DomainSearchHero />
      <DomainSearchPanel initialQuery={params.get("q") || ""} />
    </div>
  );
}
