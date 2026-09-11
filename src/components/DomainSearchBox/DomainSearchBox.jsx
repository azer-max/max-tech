import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchDomains } from "../../lib/domainApi.js";
import { gsap, registerGsap, useGSAP } from "../../lib/gsapSetup.js";
import "./DomainSearchBox.css";

registerGsap();

function formatPrice(item) {
  if (item.availability !== "available" || !item.price) {
    return item.availability === "available" ? "Price on request" : "—";
  }
  return `$${item.price.toFixed(2)} / ${item.registrationPeriod} yr`;
}

export default function DomainSearchBox({
  heading = "Find your perfect domain",
  supporting = "Check domain availability and find the right digital address for your business.",
  compact = false,
  initialQuery = "",
  autoSearch = false,
  redirectOnSearch = false,
}) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [payload, setPayload] = useState(null);
  const rootRef = useRef(null);
  const navigate = useNavigate();
  const hasSearched = status !== "idle";

  const results = payload?.results || [];
  const alternatives = payload?.alternatives || [];

  useGSAP(
    () => {
      if (!results.length) {
        return;
      }

      gsap.fromTo(
        ".domain-result",
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: "maxtech" }
      );
    },
    { scope: rootRef, dependencies: [payload] }
  );

  useEffect(() => {
    if (autoSearch && initialQuery) {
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

    setError("");
    setStatus("loading");

    try {
      const data = await searchDomains(nextQuery);
      setPayload(data);
      setStatus("ready");
    } catch (err) {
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

      <form className={`domain-search-form ${status === "loading" ? "is-loading" : ""}`} onSubmit={onSubmit}>
        <label className="visually-hidden" htmlFor="domain-query">
          Search domain
        </label>
        <input
          id="domain-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="yourbrand.com"
          autoComplete="off"
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Scanning" : "Search Domain"}
        </button>
        <span className="domain-search-scan" aria-hidden="true" />
      </form>

      {error ? <p className="domain-search-error">{error}</p> : null}

      {hasSearched && results.length ? (
        <div className="domain-results">
          {results.map((item) => (
            <article
              key={item.domain}
              className={`domain-result ${item.availability}`}
              data-cursor="card"
            >
              <div>
                <strong>{item.domain}</strong>
                <span>
                  {item.availability === "available" ? "✓ Available" : "✕ Taken"}
                </span>
              </div>
              <p>{formatPrice(item)}</p>
              {item.availability === "available" ? (
                <button type="button" onClick={() => navigate(`/domain-search/register?domain=${item.domain}`)}>
                  Register
                </button>
              ) : (
                <a href="#domain-alternatives">View Alternatives</a>
              )}
            </article>
          ))}
        </div>
      ) : null}

      {alternatives.length ? (
        <div id="domain-alternatives" className="domain-alternatives">
          <p className="section-eyebrow">You may also like</p>
          <div>
            {alternatives.map((item) => (
              <article key={item.domain} className={`domain-result ${item.availability}`}>
                <div>
                  <strong>{item.domain}</strong>
                  <span>
                    {item.availability === "available" ? "✓ Available" : "✕ Taken"}
                  </span>
                </div>
                <p>{formatPrice(item)}</p>
                {item.availability === "available" ? (
                  <button type="button" onClick={() => navigate(`/domain-search/register?domain=${item.domain}`)}>
                    Register
                  </button>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
