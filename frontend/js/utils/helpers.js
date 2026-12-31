export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function redirect(path) {
  window.location.assign(path);
}

export function showMessage(element, message, type = "info") {
  if (!element) return;
  element.textContent = message;
  element.dataset.type = type;
}

export function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
