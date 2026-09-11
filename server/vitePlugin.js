import { handleDomainRegister, handleDomainSearch } from "./domainSearch.js";

export function domainSearchMiddleware() {
  return {
    name: "max-tech-domain-search-api",
    configureServer(server) {
      server.middlewares.use("/api/domain-search", (req, res) => {
        handleDomainSearch(req, res);
      });
      server.middlewares.use("/api/domain-register", (req, res) => {
        handleDomainRegister(req, res);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/domain-search", (req, res) => {
        handleDomainSearch(req, res);
      });
      server.middlewares.use("/api/domain-register", (req, res) => {
        handleDomainRegister(req, res);
      });
    },
  };
}
