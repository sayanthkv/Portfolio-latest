const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function fetchPortfolioData() {
  const res = await fetch(`${API_BASE}/api/portfolio`);
  if (!res.ok) {
    throw new Error(`Failed to fetch portfolio data (${res.status})`);
  }
  return res.json();
}

export async function submitContactMessage(payload) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Failed to send message");
  }
  return data;
}
