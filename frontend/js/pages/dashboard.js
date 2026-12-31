import { requireAuth, applyRoleVisibility } from "../utils/auth-guard.js";
import { logout } from "../services/auth.service.js";
import { showMessage } from "../utils/helpers.js";

if (requireAuth()) {
  applyRoleVisibility();
  const form = document.querySelector("#logoutForm");
  const message = document.querySelector("#dashboardMessage");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    try {
      await logout();
    } catch (error) {
      showMessage(message, error.message, "error");
    } finally {
      window.location.assign("./login.html");
    }
  });
}
