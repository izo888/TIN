import { login } from "../auth.js";
import { qs } from "../lib/format.js";

const form = document.getElementById("login-form");
const msg = document.getElementById("login-msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";

  const fd = new FormData(form);
  try {
    await login(fd.get("email"), fd.get("password"));
    const ret = qs("return") || "/account.html";
    location.href = ret;
  } catch (err) {
    msg.textContent = `❌ ${err.message}`;
  }
});
