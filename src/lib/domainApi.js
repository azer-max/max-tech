export async function searchDomains(query) {
  const response = await fetch("/api/domain-search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ domain: query }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message || "We couldn't complete the search right now.\nPlease try again."
    );
    error.code = data.error || "NETWORK_ERROR";
    throw error;
  }

  return data;
}

export async function submitDomainRegistration(payload) {
  const response = await fetch("/api/domain-register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "We couldn't complete the search right now.\nPlease try again.");
  }

  return data;
}
