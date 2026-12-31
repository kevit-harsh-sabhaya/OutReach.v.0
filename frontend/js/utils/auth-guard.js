import { storage } from "./storage.js";
import { redirect } from "./helpers.js";

export function requireAuth() {
  if (!storage.getToken()) {
    redirect(location.pathname.includes("/contact/") ? "../login.html" : "./login.html");
    return false;
  }
  return true;
}

export function getCurrentRole() {
  const user = storage.getUser();
  return String(user?.role || user?.roles?.[0] || "").toLowerCase();
}

export function isEditor() {
  return getCurrentRole() === "editor";
}

export function applyRoleVisibility() {
  document.querySelectorAll("[data-editor-only]").forEach(el => {
    el.hidden = !isEditor();
  });
}
