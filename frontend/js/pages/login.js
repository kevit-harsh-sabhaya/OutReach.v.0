import { login } from "../services/auth.service.js";
import { showMessage, redirect } from "../utils/helpers.js";

const form = document.querySelector("#loginForm");
const message = document.querySelector("#loginMessage");

form?.addEventListener("submit", async event => {
  event.preventDefault();
  const email = document.querySelector("#email")?.value.trim();
  const password = document.querySelector("#password")?.value;
  const button = form.querySelector('button[type="submit"]');

  if (!email || !password) {
    showMessage(message, "Email and password are required.", "error");
    return;
  }

  try {
    if (button) button.disabled = true;
    showMessage(message, "Signing in...");
    await login(email, password);
    redirect("./dashboard.html");
  } catch (error) {
    showMessage(message, error.message, "error");
  } finally {
    if (button) button.disabled = false;
  }
});
