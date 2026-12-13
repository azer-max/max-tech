import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchDomains } from "../../lib/domainApi.js";
import { gsap, registerGsap, useGSAP } from "../../lib/gsapSetup.js";
import "./DomainSearchBox.css";

registerGsap();

function formatMoney(amount, currency = "EGP") {
  return `${Number(amount).toLocaleString("en-EG")} ${currency}`;
}

function PriceDisplay({ item }) {
  if (item.availability !== "available" || item.price == null) {
    return "—";
  }

  const currency = item.currency || "EGP";
  const years = item.registrationPeriod || 1;
  const sale = Number(item.price);
  const original =
    item.renewalPrice != null && Number(item.renewalPrice) > sale
      ? Number(item.renewalPrice)
      : null;

  return (
    <>
      {original != null ? (
        <span className="domain-result-price-old">{formatMoney(original, currency)}</span>
      ) : null}
      <span className="domain-result-price-new">
        {formatMoney(sale, currency)} / {years} yr
      </span>
    </>
  );
}

function dedupeListings(items) {
  return items.filter(
    (item, index, list) =>
      (item.availability === "available" || item.availability === "taken") &&
      list.findIndex((entry) => entry.domain === item.domain) === index
  );
}

function ResultsCard({ title, eyebrow, variant, items, emptyLabel, onRegister }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className={`domain-results-card is-${variant}`} data-cursor="card">
      <div className="domain-results-card-head">
        <p className="section-eyebrow">{eyebrow}</p>
        <strong>
          {items.length} {title.toLowerCase()}
        </strong>
      </div>

      <ul className="domain-results-list">
        {items.map((item) => (
          <li key={item.domain} className={`domain-result-row ${item.availability}`}>
            <div className="domain-result-main">
              <strong>{item.domain}</strong>
              <span>{item.availability === "available" ? "Available" : "Not available"}</span>
            </div>
            <p className="domain-result-price">
              <PriceDisplay item={item} />
            </p>
            {item.availability === "available" ? (
              <button type="button" onClick={() => onRegister(item.domain)}>
                Register
              </button>
            ) : (
              <span className="domain-result-taken-label">{emptyLabel}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DomainSearchBox({
  heading = "Find your perfect domain",
  supporting = "Check domain availability and find the right digital address for your business.",
  compact = false,
  initialQuery = "",
  autoSearch = false,
  redirectOnSearch = false,
  inputId,
}) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [payload, setPayload] = useState(null);
  const rootRef = useRef(null);
  const requestIdRef = useRef(0);
  const navigate = useNavigate();
  const generatedId = useId();
  const fieldId = inputId || generatedId;
  const hasSearched = status !== "idle";

  const listings = dedupeListings([
    ...(payload?.results || []),
    ...(payload?.alternatives || []),
  ]);
  const available = listings.filter((item) => item.availability === "available");
  const taken = listings.filter((item) => item.availability === "taken");

  useGSAP(
    () => {
      if (!listings.length) {
        return;
      }

      gsap.fromTo(
        ".domain-results-card",
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: "power2.out" }
      );
    },
    { scope: rootRef, dependencies: [payload] }
  );

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (autoSearch && initialQuery.trim()) {
      runSearch(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSearch, initialQuery]);

  async function runSearch(value) {
    const nextQuery = (value ?? query).trim();
    if (!nextQuery) {
      setError("Enter a business name or domain to search.");
      setStatus("error");
      return;
    }

    const requestId = ++requestIdRef.current;
    setError("");
    setStatus("loading");
    setPayload(null);

    try {
      const data = await searchDomains(nextQuery);
      if (requestId !== requestIdRef.current) {
        return;
      }
      setPayload(data);
      setStatus("ready");
    } catch (err) {
      if (requestId !== requestIdRef.current) {
        return;
      }
      setPayload(null);
      setError(err.message || "We couldn't complete the search right now.\nPlease try again.");
      setStatus("error");
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    const nextQuery = query.trim();

    if (redirectOnSearch) {
      if (!nextQuery) {
        setError("Enter a business name or domain to search.");
        setStatus("error");
        return;
      }

      navigate(`/domain-search?q=${encodeURIComponent(nextQuery)}`);
      return;
    }

    runSearch(nextQuery);
  }

  return (
    <div ref={rootRef} className={`domain-search-box ${compact ? "is-compact" : ""}`}>
      {!compact ? (
        <div className="domain-search-copy">
          <p className="section-eyebrow">Domain Search</p>
          <h2>{heading}</h2>
          <p>{supporting}</p>
        </div>
      ) : null}

      <form
        className={`domain-search-form ${status === "loading" ? "is-loading" : ""}`}
        onSubmit={onSubmit}
      >
        <label className="visually-hidden" htmlFor={fieldId}>
          Search domain
        </label>
        <input
          id={fieldId}
          name="domain"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="yourbrand.com"
          autoComplete="off"
          enterKeyHint="search"
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Scanning" : "Search Domain"}
        </button>
        <span className="domain-search-scan" aria-hidden="true" />
      </form>

      {error ? <p className="domain-search-error">{error}</p> : null}

      {status === "ready" && !listings.length ? (
        <p className="domain-search-error">No results found. Try another name.</p>
      ) : null}

      {hasSearched && listings.length ? (
        <div className="domain-results-stack">
          <ResultsCard
            title="Available"
            eyebrow="Available"
            variant="available"
            items={available}
            emptyLabel="Taken"
            onRegister={(domain) => navigate(`/domain-search/register?domain=${domain}`)}
          />
          <ResultsCard
            title="Not available"
            eyebrow="Not available"
            variant="taken"
            items={taken}
            emptyLabel="Taken"
            onRegister={(domain) => navigate(`/domain-search/register?domain=${domain}`)}
          />
        </div>
      ) : null}
    </div>
  );
}
