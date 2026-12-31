import { API_CONFIG } from "../config/api.config.js";
import { apiRequest } from "./api.js";
import { storage } from "../utils/storage.js";

export async function login(email, password) {
  // Adjust the request property names to match your API documentation.
  const result = await apiRequest(API_CONFIG.ENDPOINTS.login, {
    method: "POST",
    body: JSON.stringify({ email, password })
  });

  // Supports common response names. Confirm the actual response from your API.
  const token = result.accessToken || result.token || result.data?.accessToken || result.data?.token;
  const user = result.user || result.data?.user || {
    role: result.role || result.data?.role
  };

  if (!token) throw new Error("Login succeeded but no JWT token was found in the response.");
  storage.setSession(token, user);
  return { token, user };
}

export async function logout() {
  try {
    await apiRequest(API_CONFIG.ENDPOINTS.logout, { method: "POST" });
  } finally {
    storage.clear();
  }
}
