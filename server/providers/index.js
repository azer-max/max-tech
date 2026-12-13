import { checkDomainsWithRdap } from "./rdapProvider.js";
import { checkDomainsWithRegistrar } from "./registrarProvider.js";

export async function checkDomains(payload) {
  if (process.env.REGISTRAR_API_KEY && process.env.REGISTRAR_PROVIDER) {
    return checkDomainsWithRegistrar(payload);
  }

  return checkDomainsWithRdap(payload);
}
