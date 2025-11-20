export const API_BASE = import.meta.env.VITE_API_URL;


export async function createLink(url, code) {
  const res = await fetch(`${API_BASE}/api/links`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, code }),
  });
  return res.json();
}

export async function getAllLinks() {
  const res = await fetch(`${API_BASE}/api/links`);
  return res.json();
}

export async function getLinkStats(code) {
  const res = await fetch(`${API_BASE}/api/links/${code}`);
  return res.json();
}

export async function deleteLink(code) {
  const res = await fetch(`${API_BASE}/api/links/${code}`, { method: "DELETE" });
  return res.json();
}
