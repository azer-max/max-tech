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

export const PRICE_CATALOG = {
  ".com": { price: 14.99, renewalPrice: 16.99, currency: "USD", registrationPeriod: 1 },
  ".net": { price: 13.99, renewalPrice: 15.99, currency: "USD", registrationPeriod: 1 },
  ".org": { price: 12.99, renewalPrice: 14.99, currency: "USD", registrationPeriod: 1 },
  ".co": { price: 24.99, renewalPrice: 28.99, currency: "USD", registrationPeriod: 1 },
  ".io": { price: 39.99, renewalPrice: 44.99, currency: "USD", registrationPeriod: 1 },
  ".tech": { price: 9.99, renewalPrice: 49.99, currency: "USD", registrationPeriod: 1 },
  ".ai": { price: 79.99, renewalPrice: 89.99, currency: "USD", registrationPeriod: 1 },
  ".store": { price: 4.99, renewalPrice: 49.99, currency: "USD", registrationPeriod: 1 },
  ".app": { price: 14.99, renewalPrice: 18.99, currency: "USD", registrationPeriod: 1 },
  default: { price: 19.99, renewalPrice: 24.99, currency: "USD", registrationPeriod: 1 },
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
