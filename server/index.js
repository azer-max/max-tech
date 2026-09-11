import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleDomainRegister, handleDomainSearch } from "./domainSearch.js";

const app = express();
const port = process.env.PORT || 4173;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, "..", "dist");

app.use("/api/domain-search", (req, res) => handleDomainSearch(req, res));
app.use("/api/domain-register", (req, res) => handleDomainRegister(req, res));
app.use(express.static(distPath));
app.get("*", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(port, () => {
  console.log(`MAX TECH listening on ${port}`);
});
