import { register } from "../auth.js";

const form = document.getElementById("register-form");
const msg = document.getElementById("register-msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";

  const fd = new FormData(form);
  try {
    await register(fd.get("name"), fd.get("email"), fd.get("password"));
    location.href = "/account.html";
  } catch (err) {
    msg.textContent = `❌ ${err.message}`;
  }
});
