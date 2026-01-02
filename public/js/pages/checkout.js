import { me } from "../auth.js";
import { apiPost } from "../api.js";
import { getCart, cartTotalCents, clearCart } from "../cart.js";
import { formatPrice } from "../lib/format.js";

function summaryLine(it) {
  return `
    <div class="summary__line">
      <span>${it.name} × ${it.qty}</span>
      <strong>${formatPrice(it.price_cents * it.qty)}</strong>
    </div>
  `;
}

async function ensureLogin() {
  const { user } = await me();
  if (!user) {
    const ret = encodeURIComponent("/checkout.html");
    location.href = `/login.html?return=${ret}`;
    return null;
  }
  return user;
}

async function main() {
  const user = await ensureLogin();
  if (!user) return;

  const items = getCart();
  if (items.length === 0) {
    location.href = "/cart.html";
    return;
  }

  const summary = document.getElementById("summary");
  const total = document.getElementById("total");
  summary.innerHTML = items.map(summaryLine).join("");
  total.textContent = formatPrice(cartTotalCents());

  const form = document.getElementById("checkout-form");
  const msg = document.getElementById("checkout-msg");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";

    const fd = new FormData(form);
    const shipping = {
      fullName: fd.get("fullName"),
      phone: fd.get("phone"),
      address1: fd.get("address1"),
      address2: fd.get("address2"),
      city: fd.get("city"),
      postalCode: fd.get("postalCode"),
      notes: fd.get("notes"),
    };

    const payload = {
      items: items.map(i => ({ productId: i.productId, qty: i.qty })),
      shipping,
    };

    try {
      const r = await apiPost("/api/orders", payload);
      clearCart();
      msg.textContent = `✅ Zamówienie zapisane. ID: ${r.orderId}`;
      setTimeout(() => location.href = "/account.html", 900);
    } catch (err) {
      msg.textContent = `❌ ${err.message}`;
    }
  });
}

main().catch(console.error);
