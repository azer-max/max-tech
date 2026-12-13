import { DomainSearchError } from "./errors.js";
import {
  DEFAULT_EXTENSIONS,
  generateAlternatives,
  normalizeQuery,
} from "./domainUtils.js";
import { getHostingerPricing } from "./hostingerPricing.js";

const RDAP_ENDPOINTS = {
  com: "https://rdap.verisign.com/com/v1/domain/",
  net: "https://rdap.verisign.com/net/v1/domain/",
  org: "https://rdap.publicinterestregistry.org/rdap/domain/",
  io: "https://rdap.nic.io/domain/",
  co: "https://rdap.nic.co/domain/",
  ai: "https://rdap.identitydigital.services/rdap/domain/",
  tech: "https://rdap.identitydigital.services/rdap/domain/",
  store: "https://rdap.identitydigital.services/rdap/domain/",
  app: "https://rdap.nic.google/domain/",
};

const PUBLIC_ERROR_MESSAGE =
  "We couldn't complete the search right now.\nPlease try again.";

async function fetchRdap(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    return await fetch(url, {
      method: "GET",
      headers: { Accept: "application/rdap+json, application/json" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function lookupDomain(domain, extension) {
  const tld = extension.replace(".", "").toLowerCase();
  const primary = RDAP_ENDPOINTS[tld]
    ? `${RDAP_ENDPOINTS[tld]}${domain}`
    : `https://rdap.org/domain/${domain}`;
  const fallback = `https://rdap.org/domain/${domain}`;

  try {
    const response = await fetchRdap(primary);

    if (response.status === 404) {
      return { available: true };
    }

    if (response.status === 200) {
      return { available: false };
    }

    if (response.status === 429) {
      throw new DomainSearchError("RATE_LIMIT", PUBLIC_ERROR_MESSAGE, 429);
    }

    if (primary !== fallback) {
      const retry = await fetchRdap(fallback);
      if (retry.status === 404) return { available: true };
      if (retry.status === 200) return { available: false };
    }

    return null;
  } catch (error) {
    if (error instanceof DomainSearchError) {
      throw error;
    }

    try {
      const retry = await fetchRdap(fallback);
      if (retry.status === 404) return { available: true };
      if (retry.status === 200) return { available: false };
    } catch {
      return null;
    }

    return null;
  }
}

async function toResult(domain, available) {
  const ext = `.${domain.split(".").pop()}`;
  const pricing = await getHostingerPricing(ext);

  return {
    domain,
    availability: available ? "available" : "taken",
    price: available ? pricing.price : null,
    currency: pricing.currency,
    registrationPeriod: pricing.registrationPeriod,
    renewalPrice: available ? pricing.renewalPrice : null,
    priceSource: pricing.priceSource,
  };
}

export async function checkDomainsWithRdap(payload) {
  const parsed = normalizeQuery(payload);

  if (!parsed) {
    throw new DomainSearchError(
      "INVALID_DOMAIN",
      "Enter a valid domain name to search.",
      400
    );
  }

  const { name, extensions, requestedDomain } = parsed;
  const uniqueExtensions = [...new Set(extensions.length ? extensions : DEFAULT_EXTENSIONS)];

  const lookups = (
    await Promise.all(
      uniqueExtensions.map(async (extension) => {
        const domain = `${name}${extension}`;
        const result = await lookupDomain(domain, extension);
        return result ? toResult(domain, result.available) : null;
      })
    )
  ).filter(Boolean);

  if (!lookups.length) {
    throw new DomainSearchError("NETWORK_ERROR", PUBLIC_ERROR_MESSAGE, 502);
  }

  const requested =
    lookups.find((item) => item.domain === requestedDomain) || lookups[0];

  let alternatives = [];
  if (requested?.availability === "taken") {
    const altNames = generateAlternatives(name, requested.domain);
    const unused = altNames.filter(
      (domain) => !lookups.some((item) => item.domain === domain)
    );

    alternatives = (
      await Promise.all(
        unused.slice(0, 6).map(async (domain) => {
          const ext = `.${domain.split(".").slice(1).join(".")}`;
          const result = await lookupDomain(domain, ext);
          return result ? toResult(domain, result.available) : null;
        })
      )
    ).filter(Boolean);
  }

  return {
    query: name,
    requestedDomain,
    results: lookups,
    alternatives,
    provider: "rdap",
    pricingProvider: "hostinger",
  };
}
