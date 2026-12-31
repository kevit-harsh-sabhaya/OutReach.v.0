import { requireAuth, applyRoleVisibility, isEditor } from "../utils/auth-guard.js";
import { getContact } from "../services/contact.service.js";
import { getQueryParam, redirect, showMessage, escapeHtml } from "../utils/helpers.js";

const id = getQueryParam("id");
const message = document.querySelector("#contactMessage");

if (requireAuth()) {
  applyRoleVisibility();
  if (!id) {
    showMessage(message, "Contact ID is missing.", "error");
  } else {
    try {
      const result = await getContact(id);
      const contact = result.data || result.contact || result;
      const fields = {
        detailName: contact.name, detailEmail: contact.email,
        detailCompany: contact.company, detailPhone: contact.phone
      };
      Object.entries(fields).forEach(([elementId, value]) => {
        const element = document.getElementById(elementId);
        if (element) element.textContent = value || "-";
      });
      document.querySelector("#updateContactForm")?.addEventListener("submit", event => {
        event.preventDefault();
        if (isEditor()) redirect(`./contacts-update.html?id=${encodeURIComponent(id)}`);
      });
      document.querySelector("#deleteContactFormLink")?.addEventListener("submit", event => {
        event.preventDefault();
        if (isEditor()) redirect(`./contacts-delete.html?id=${encodeURIComponent(id)}`);
      });
    } catch (error) {
      showMessage(message, error.message, "error");
    }
  }
}
