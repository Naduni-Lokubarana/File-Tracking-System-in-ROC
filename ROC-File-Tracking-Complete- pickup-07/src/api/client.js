// Main responsibilities in this file:
// Handles API address.
// Handles request headers.
// Handles login token.
// Handles JSON responses.
// Handles errors.
// Handles returned data.
// Use VITE_API_URL in deployed environments and Vite's /api proxy locally.
const API = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

// Central JSON request helper: attaches the JWT and normalizes API errors.
export async function jsonFetch(path, options = {}) {
  const token = localStorage.getItem("roc_token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API}${path}`, { ...options, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.message || "Server error");
    error.status = response.status;
    throw error;
  }
  return body;
}
