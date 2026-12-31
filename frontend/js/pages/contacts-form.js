import { requireAuth, isEditor } from "../utils/auth-guard.js";
import { createContact, getContact, updateContact } from "../services/contact.service.js";
import { getQueryParam, redirect, showMessage } from "../utils/helpers.js";

const form = document.querySelector("#contact-form");
const id = getQueryParam("id");
const message = document.querySelector("#contactMessage");
const fields = ["name", "email", "company", "phone", "tags"];

function readForm() {
  const value = {};
  fields.forEach(key => {
    const input = document.getElementById(key);
    if (input) value[key] = input.value.trim();
  });
  if (value.tags) value.tags = value.tags.split(",").map(tag => tag.trim()).filter(Boolean);
  else value.tags = [];
  return value;
}

if (requireAuth()) {
  if (!isEditor()) {
    showMessage(message, "Viewer role cannot create or update contacts.", "error");
    if (form) form.querySelectorAll("input,button").forEach(el => el.disabled = true);
  } else {
    if (id) {
      try {
        const result = await getContact(id);
        const contact = result.data || result.contact || result;
        fields.forEach(key => {
          const input = document.getElementById(key);
          if (input) input.value = Array.isArray(contact[key]) ? contact[key].join(", ") : (contact[key] || "");
        });
      } catch (error) { showMessage(message, error.message, "error"); }
    }

    form?.addEventListener("submit", async event => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      try {
        if (button) button.disabled = true;
        const payload = readForm();
        if (!payload.name || !payload.phone) throw new Error("Name and phone are required.");
        if (id) await updateContact(id, payload);
        else await createContact(payload);
        redirect(`./contacts-main.html`);
      } catch (error) {
        showMessage(message, error.message, "error");
      } finally {
        if (button) button.disabled = false;
      }
    });
  }
  document.querySelector("#cancelContactForm")?.addEventListener("submit", event => {
    event.preventDefault(); redirect("./contacts-main.html");
  });
}
