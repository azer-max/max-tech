import { checkDomains } from "./providers/index.js";
import { DomainSearchError } from "./providers/errors.js";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const hits = new Map();

function getClientId(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "local"
  );
}

function enforceRateLimit(req) {
  const id = getClientId(req);
  const now = Date.now();
  const existing = hits.get(id) || [];
  const recent = existing.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    const error = new DomainSearchError(
      "RATE_LIMIT",
      "We couldn't complete the search right now.\nPlease try again.",
      429
    );
    throw error;
  }

  recent.push(now);
  hits.set(id, recent);
}

export function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(
          new DomainSearchError(
            "INVALID_DOMAIN",
            "We couldn't complete the search right now.\nPlease try again.",
            400
          )
        );
      }
    });
    req.on("error", () => {
      reject(
        new DomainSearchError(
          "NETWORK_ERROR",
          "We couldn't complete the search right now.\nPlease try again.",
          502
        )
      );
    });
  });
}

export async function handleDomainSearch(req, res) {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "METHOD_NOT_ALLOWED" }));
    return;
  }

  try {
    enforceRateLimit(req);
    const body = await parseJsonBody(req);
    const result = await checkDomains(body);
    res.statusCode = 200;
    res.end(JSON.stringify(result));
  } catch (error) {
    const status = error.statusCode || 500;
    const code = error.code || "PROVIDER_UNAVAILABLE";
    res.statusCode = status;
    res.end(
      JSON.stringify({
        error: code,
        message:
          error.message ||
          "We couldn't complete the search right now.\nPlease try again.",
      })
    );
  }
}

export async function handleDomainRegister(req, res) {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "METHOD_NOT_ALLOWED" }));
    return;
  }

  try {
    const body = await parseJsonBody(req);
    const { domain, name, email, company, phone } = body;

    if (!domain || !name || !email) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          error: "INVALID_REQUEST",
          message: "Please provide your name, email and chosen domain.",
        })
      );
      return;
    }

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        ok: true,
        domain,
        lead: { name, email, company: company || "", phone: phone || "" },
        nextStep: "registrar-checkout",
        message:
          "Your registration request is ready. Connect a registrar API to complete checkout.",
      })
    );
  } catch {
    res.statusCode = 500;
    res.end(
      JSON.stringify({
        error: "NETWORK_ERROR",
        message: "We couldn't complete the search right now.\nPlease try again.",
      })
    );
  }
}
