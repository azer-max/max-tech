export const DEFAULT_EXTENSIONS = [
  ".com",
  ".net",
  ".org",
  ".co",
  ".io",
  ".tech",
  ".ai",
  ".store",
  ".app",
];

/** Catalog prices in Egyptian Pounds (EGP). */
export const PRICE_CATALOG = {
  ".com": { price: 749, renewalPrice: 849, currency: "EGP", registrationPeriod: 1 },
  ".net": { price: 699, renewalPrice: 799, currency: "EGP", registrationPeriod: 1 },
  ".org": { price: 649, renewalPrice: 749, currency: "EGP", registrationPeriod: 1 },
  ".co": { price: 1249, renewalPrice: 1449, currency: "EGP", registrationPeriod: 1 },
  ".io": { price: 1999, renewalPrice: 2249, currency: "EGP", registrationPeriod: 1 },
  ".tech": { price: 499, renewalPrice: 2499, currency: "EGP", registrationPeriod: 1 },
  ".ai": { price: 3999, renewalPrice: 4499, currency: "EGP", registrationPeriod: 1 },
  ".store": { price: 249, renewalPrice: 2499, currency: "EGP", registrationPeriod: 1 },
  ".app": { price: 749, renewalPrice: 949, currency: "EGP", registrationPeriod: 1 },
  default: { price: 999, renewalPrice: 1249, currency: "EGP", registrationPeriod: 1 },
};

const LABEL_PATTERN = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;

export function normalizeQuery(payload = {}) {
  const raw = String(payload.domain || payload.query || payload.name || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");

  if (!raw) {
    return null;
  }

  const hasDot = raw.includes(".");
  const extension = payload.extension
    ? `.${String(payload.extension).replace(/^\./, "").toLowerCase()}`
    : hasDot
      ? `.${raw.split(".").slice(1).join(".")}`
      : "";

  const name = hasDot ? raw.split(".")[0] : raw.replace(/[^a-z0-9-]/g, "");

  if (!LABEL_PATTERN.test(name)) {
    return null;
  }

  const requestedExtension = extension && DEFAULT_EXTENSIONS.includes(extension)
    ? extension
    : hasDot && extension
      ? extension.startsWith(".")
        ? extension
        : `.${extension}`
      : ".com";

  const extensions = payload.extensions?.length
    ? payload.extensions.map((item) =>
        `.${String(item).replace(/^\./, "").toLowerCase()}`
      )
    : [requestedExtension, ...DEFAULT_EXTENSIONS.filter((item) => item !== requestedExtension)];

  return {
    name,
    extensions,
    requestedDomain: `${name}${requestedExtension.startsWith(".") ? requestedExtension : `.${requestedExtension}`}`,
  };
}

export function generateAlternatives(name, takenDomain) {
  const hyphenated = name.endsWith("tech") && name.length > 4
    ? `${name.slice(0, -4)}-tech`
    : `${name.slice(0, Math.max(3, Math.floor(name.length / 2)))}-${name.slice(Math.max(3, Math.floor(name.length / 2)))}`;

  const candidates = [
    `${name}.tech`,
    `${name}.ai`,
    `${name}.io`,
    `get${name}.com`,
    `${name}solutions.com`,
    `${hyphenated}.com`,
    `${name}hq.com`,
    `${name}.app`,
  ];

  return [...new Set(candidates)].filter((domain) => domain !== takenDomain);
}
