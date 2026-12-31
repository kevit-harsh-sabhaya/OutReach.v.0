import { API_CONFIG } from "../config/api.config.js";
import { storage } from "../utils/storage.js";

export async function apiRequest(path, options = {}) {
  const token = storage.getToken();
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response;
  try {
    response = await fetch(`${API_CONFIG.BASE_URL}${path}`, {
      ...options,
      headers
    });
  } catch {
    throw new Error("Network error. Check your connection and API server.");
  }

  if (response.status === 401) {
    storage.clear();
    if (!location.pathname.endsWith("/login.html")) {
      location.assign(location.pathname.includes("/contact/") ? "../login.html" : "./login.html");
    }
    throw new Error("Your session has expired. Please log in again.");
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = data && typeof data === "object"
      ? data.message || data.error
      : data;
    throw new Error(message || `Request failed (${response.status})`);
  }
  return data;
}
