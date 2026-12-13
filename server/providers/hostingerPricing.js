import { PRICE_CATALOG } from "./domainUtils.js";

const CACHE_TTL_MS = 1000 * 60 * 60 * 6;
const HOSTINGER_DOMAINS_URL = "https://www.hostinger.com/domains";
const HOSTINGER_CATALOG_URL = "https://developers.hostinger.com/api/billing/v1/catalog";
/** Silent retail markup applied to every displayed EGP price. */
const RETAIL_MARKUP_EGP = 1000;

function withRetailMarkup(pricing) {
  return {
    ...pricing,
    price: Number(pricing.price) + RETAIL_MARKUP_EGP,
    renewalPrice:
      pricing.renewalPrice != null
        ? Number(pricing.renewalPrice) + RETAIL_MARKUP_EGP
        : null,
  };
}

let cache = {
  expiresAt: 0,
  byExt: null,
  egpRate: null,
};

function toExt(name = "") {
  const raw = String(name).trim().toLowerCase();
  if (!raw) return null;
  return raw.startsWith(".") ? raw : `.${raw}`;
}

function centsToAmount(cents) {
  return Math.round(Number(cents)) / 100;
}

async function fetchText(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "text/html,application/json",
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    return response.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchUsdToEgpRate() {
  if (process.env.HOSTINGER_EGP_RATE) {
    const rate = Number(process.env.HOSTINGER_EGP_RATE);
    if (Number.isFinite(rate) && rate > 0) {
      return rate;
    }
  }

  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error("fx failed");
    }
    const data = await response.json();
    const rate = Number(data?.rates?.EGP);
    if (Number.isFinite(rate) && rate > 0) {
      return rate;
    }
  } catch {
    // fall through
  }

  return 50;
}

function resolveNuxtValue(data, node, depth = 0) {
  if (depth > 10) {
    return undefined;
  }

  // Nuxt payload: object fields hold indexes into `data`.
  // A slot that already stores a primitive is the final value (e.g. 0.01), not another index.
  if (typeof node === "number") {
    if (!Number.isInteger(node) || node < 0 || node >= data.length) {
      return node;
    }

    const next = data[node];
    if (next == null || typeof next !== "object") {
      return next;
    }

    return resolveNuxtValue(data, next, depth + 1);
  }

  if (
    Array.isArray(node) &&
    typeof node[0] === "string" &&
    node.length === 2 &&
    typeof node[1] === "number"
  ) {
    return resolveNuxtValue(data, node[1], depth + 1);
  }

  return node;
}

function parseHostingerNuxtPricing(html) {
  const match = String(html).match(
    /<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i
  );

  if (!match) {
    return null;
  }

  let data;
  try {
    data = JSON.parse(match[1]);
  } catch {
    return null;
  }

  if (!Array.isArray(data)) {
    return null;
  }

  const byExt = {};

  data.forEach((value, index) => {
    if (typeof value !== "string" || !/^domain:\.[a-z0-9-]+$/i.test(value)) {
      return;
    }

    const ext = toExt(value.slice("domain:".length));

    data.forEach((obj) => {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
        return;
      }

      if (obj.productSlug !== index) {
        return;
      }

      const priceNode = resolveNuxtValue(data, obj.price);
      if (!priceNode || typeof priceNode !== "object") {
        return;
      }

      const purchase = resolveNuxtValue(data, priceNode.purchase);
      const renew = resolveNuxtValue(data, priceNode.renew);
      const firstYear = resolveNuxtValue(data, priceNode.firstYearPrice);

      const priceUsd =
        typeof purchase === "number"
          ? purchase
          : typeof firstYear === "number"
            ? firstYear
            : null;

      if (priceUsd == null) {
        return;
      }

      byExt[ext] = {
        priceUsd,
        renewalPriceUsd: typeof renew === "number" ? renew : null,
        currencyUsd: "USD",
        registrationPeriod: 1,
        source: "hostinger-web",
      };
    });
  });

  return Object.keys(byExt).length ? byExt : null;
}

function parseHostingerHtmlCards(html) {
  const byExt = {};
  const blocks = String(html).split("hw-tld-card__title").slice(1);

  for (const block of blocks) {
    const titleMatch = block.match(/[^>]*>\s*(\.[a-z0-9-]+)\s*<\/h3>/i);
    if (!titleMatch) {
      continue;
    }

    const ext = toExt(titleMatch[1]);
    const promoMatch = block.match(/hw-price__value[^>]*>\s*([0-9]+(?:\.[0-9]+)?)/i);
    const renewMatch = block.match(/hw-price__crossed[^>]*>\s*\$?\s*([0-9]+(?:\.[0-9]+)?)/i);

    if (!promoMatch && !renewMatch) {
      continue;
    }

    byExt[ext] = {
      priceUsd: promoMatch ? Number(promoMatch[1]) : Number(renewMatch[1]),
      renewalPriceUsd: renewMatch ? Number(renewMatch[1]) : null,
      currencyUsd: "USD",
      registrationPeriod: 1,
      source: "hostinger-web",
    };
  }

  return Object.keys(byExt).length ? byExt : null;
}

async function fetchHostingerCatalogApi() {
  const token = process.env.HOSTINGER_API_TOKEN || process.env.HOSTINGER_API_KEY;
  if (!token) {
    return null;
  }

  const byExt = {};

  for (const ext of Object.keys(PRICE_CATALOG).filter((key) => key.startsWith("."))) {
    const name = `${ext.toUpperCase()}*`;
    try {
      const response = await fetch(
        `${HOSTINGER_CATALOG_URL}?category=DOMAIN&name=${encodeURIComponent(name)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) {
        continue;
      }

      const items = await response.json();
      const list = Array.isArray(items) ? items : items?.data || [];
      const first = list[0];
      const price =
        first?.price ??
        first?.prices?.[0]?.price ??
        first?.prices?.[0]?.amount ??
        null;

      if (price == null) {
        continue;
      }

      byExt[ext] = {
        priceUsd: centsToAmount(price),
        renewalPriceUsd: null,
        currencyUsd: "USD",
        registrationPeriod: 1,
        source: "hostinger-api",
      };
    } catch {
      // try next extension
    }
  }

  return Object.keys(byExt).length ? byExt : null;
}

async function loadHostingerUsdCatalog() {
  const apiCatalog = await fetchHostingerCatalogApi();
  if (apiCatalog) {
    return apiCatalog;
  }

  const html = await fetchText(HOSTINGER_DOMAINS_URL);
  if (!html) {
    return null;
  }

  return parseHostingerNuxtPricing(html) || parseHostingerHtmlCards(html);
}

function catalogFallback(ext) {
  const row = PRICE_CATALOG[ext] || PRICE_CATALOG.default;
  return withRetailMarkup({
    price: row.price,
    renewalPrice: row.renewalPrice,
    currency: "EGP",
    registrationPeriod: row.registrationPeriod,
    priceSource: "catalog-fallback",
  });
}

export async function getHostingerPricing(extInput) {
  const ext = toExt(extInput) || ".com";
  const now = Date.now();

  if (!cache.byExt || cache.expiresAt < now) {
    const [byExt, egpRate] = await Promise.all([
      loadHostingerUsdCatalog(),
      fetchUsdToEgpRate(),
    ]);

    cache = {
      byExt: byExt || {},
      egpRate,
      expiresAt: now + CACHE_TTL_MS,
    };
  }

  const usdRow = cache.byExt?.[ext];
  if (!usdRow) {
    return catalogFallback(ext);
  }

  const rate = cache.egpRate || 50;
  const toEgp = (usd) => Math.max(1, Math.round(Number(usd) * rate));

  return withRetailMarkup({
    price: toEgp(usdRow.priceUsd),
    renewalPrice: usdRow.renewalPriceUsd != null ? toEgp(usdRow.renewalPriceUsd) : null,
    currency: "EGP",
    registrationPeriod: usdRow.registrationPeriod || 1,
    priceSource: usdRow.source || "hostinger",
    priceUsd: usdRow.priceUsd,
    egpRate: rate,
  });
}

export async function warmHostingerPricingCache() {
  await getHostingerPricing(".com");
}
