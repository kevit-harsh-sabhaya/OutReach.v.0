import { requireAuth, applyRoleVisibility, isEditor } from "../utils/auth-guard.js";
import { listContacts, deleteContact } from "../services/contact.service.js";
import { showMessage, escapeHtml } from "../utils/helpers.js";
import { logout } from "../services/auth.service.js";

const tbody = document.querySelector(".contact-table-body");
const searchInput = document.querySelector("#contactSearch");
const fieldSelect = document.querySelector("#contactField");
const searchButton = document.querySelector("#contactSearchButton");
const pagination = document.querySelector(".pagination");
let currentPage = 1;
let totalPages = 1;
const pageSize = 10;

function normalizeList(result) {
  const data = result.data ?? result;
  const items = Array.isArray(data) ? data : data.items || data.contacts || data.results || [];
  const total = data.totalPages || data.pages || result.totalPages;
  const count = data.total || result.total;
  return { items, totalPages: Number(total || (count ? Math.ceil(count / pageSize) : 1)) };
}

function renderContacts(items) {
  if (!tbody) return;
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="4">No contacts found.</td></tr>';
    return;
  }
  tbody.innerHTML = items.map(contact => {
    const id = contact._id || contact.id;
    const name = escapeHtml(contact.name || "");
    const email = escapeHtml(contact.email || "");
    const company = escapeHtml(contact.company || "");
    const query = `?id=${encodeURIComponent(id)}`;
    return `<tr>
      <td>${name}</td><td>${email}</td><td>${company}</td>
      <td>
        <a class="view-btn" href="./contacts-detail.html${query}">View</a>
        ${isEditor() ? `<a class="edit-btn" href="./contacts-update.html${query}">Edit</a>
        <button type="button" class="delete-btn" data-delete-id="${escapeHtml(id)}">Delete</button>` : ""}
      </td>
    </tr>`;
  }).join("");
}

function renderPagination() {
  if (!pagination) return;
  pagination.innerHTML = `
    <button type="button" data-page="${Math.max(1, currentPage - 1)}" ${currentPage <= 1 ? "disabled" : ""}>Previous</button>
    <span>Page ${currentPage} of ${totalPages}</span>
    <button type="button" data-page="${Math.min(totalPages, currentPage + 1)}" ${currentPage >= totalPages ? "disabled" : ""}>Next</button>`;
}

async function loadContacts() {
  try {
    if (tbody) tbody.innerHTML = '<tr><td colspan="4">Loading contacts...</td></tr>';
    const result = await listContacts({
      page: currentPage, limit: pageSize,
      search: searchInput?.value.trim() || "",
      field: fieldSelect?.value || ""
    });
    const normalized = normalizeList(result);
    totalPages = Math.max(1, normalized.totalPages);
    renderContacts(normalized.items);
    renderPagination();
  } catch (error) {
    if (tbody) tbody.innerHTML = `<tr><td colspan="4">${escapeHtml(error.message)}</td></tr>`;
  }
}

if (requireAuth()) {
  applyRoleVisibility();
  loadContacts();
  searchButton?.addEventListener("click", () => { currentPage = 1; loadContacts(); });
  searchInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") { event.preventDefault(); currentPage = 1; loadContacts(); }
  });
  pagination?.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    currentPage = Number(button.dataset.page);
    loadContacts();
  });
  tbody?.addEventListener("click", async event => {
    const button = event.target.closest("[data-delete-id]");
    if (!button) return;
    const id = button.dataset.deleteId;
    if (!confirm("Are you sure you want to delete this contact?")) return;
    try {
      await deleteContact(id);
      await loadContacts();
    } catch (error) {
      alert(error.message);
    }
  });
  document.querySelector("#logoutForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    try { await logout(); } finally { location.assign("../login.html"); }
  });
}
