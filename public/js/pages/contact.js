import { apiPost } from "../api.js";

const form = document.getElementById("contact-form");
const msg = document.getElementById("contact-msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";

  const fd = new FormData(form);
  const payload = {
    name: fd.get("name"),
    email: fd.get("email"),
    message: fd.get("message"),
  };

  try {
    await apiPost("/api/contact", payload);
    form.reset();
    msg.textContent = "✅ Wysłano wiadomość.";
  } catch (err) {
    msg.textContent = `❌ ${err.message}`;
  }
});
