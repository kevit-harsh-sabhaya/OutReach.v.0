import { requireAuth, isEditor } from "../utils/auth-guard.js";
import { deleteContact } from "../services/contact.service.js";
import { getQueryParam, redirect, showMessage } from "../utils/helpers.js";

const id = getQueryParam("id");
const form = document.querySelector("#deleteContactForm");
const message = document.querySelector("#contactMessage");

if (requireAuth()) {
  if (!isEditor()) {
    showMessage(message, "Viewer role cannot delete contacts.", "error");
    const button = document.querySelector("#deleteContactButton");
    if (button) button.disabled = true;
  }
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    if (!isEditor()) return;
    if (!id) { showMessage(message, "Contact ID is missing.", "error"); return; }
    if (!confirm("Are you sure you want to permanently delete this contact?")) return;
    try {
      const button = document.querySelector("#deleteContactButton");
      if (button) button.disabled = true;
      await deleteContact(id);
      redirect("./contacts-main.html");
    } catch (error) {
      showMessage(message, error.message, "error");
    }
  });
  document.querySelector("#cancelDeleteForm")?.addEventListener("submit", event => {
    event.preventDefault(); redirect("./contacts-main.html");
  });
}
