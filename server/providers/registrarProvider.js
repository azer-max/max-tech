import { DomainSearchError } from "./errors.js";

/**
 * Swap this adapter for Namecheap, GoDaddy, Cloudflare Registrar, etc.
 * Keep the response shape identical so the frontend UI does not change.
 */
export async function checkDomainsWithRegistrar() {
  throw new DomainSearchError(
    "PROVIDER_UNAVAILABLE",
    "We couldn't complete the search right now.\nPlease try again.",
    503
  );
}
