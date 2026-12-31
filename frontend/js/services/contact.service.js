import { API_CONFIG } from "../config/api.config.js";
import { apiRequest } from "./api.js";

const CONTACTS = API_CONFIG.ENDPOINTS.contacts;

export function listContacts({ page = 1, limit = API_CONFIG.PAGINATION.defaultLimit,
  sortBy = API_CONFIG.PAGINATION.defaultSortBy,
  sortOrder = API_CONFIG.PAGINATION.defaultSortOrder, search = "", field = "" } = {}) {
  const p = API_CONFIG.PAGINATION;
  const params = new URLSearchParams({
    [p.pageParam]: String(page),
    [p.limitParam]: String(limit),
    [p.sortByParam]: sortBy,
    [p.sortOrderParam]: sortOrder
  });
  if (search) params.set(field || "search", search);
  return apiRequest(`${CONTACTS}?${params.toString()}`);
}

export function getContact(id) {
  return apiRequest(`${CONTACTS}/${encodeURIComponent(id)}`);
}

export function createContact(contact) {
  return apiRequest(CONTACTS, { method: "POST", body: JSON.stringify(contact) });
}

export function updateContact(id, contact) {
  return apiRequest(`${CONTACTS}/${encodeURIComponent(id)}`, {
    method: "PUT", body: JSON.stringify(contact)
  });
}

export function deleteContact(id) {
  return apiRequest(`${CONTACTS}/${encodeURIComponent(id)}`, { method: "DELETE" });
}
