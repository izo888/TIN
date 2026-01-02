import { me } from "../auth.js";
import { apiGet } from "../api.js";
import { formatPrice } from "../lib/format.js";

async function main() {
  const welcome = document.getElementById("welcome");
  const ordersEl = document.getElementById("orders");

  const { user } = await me();
  if (!user) {
    location.href = "/login.html?return=" + encodeURIComponent("/account.html");
    return;
  }

  welcome.textContent = `Cześć, ${user.name} (${user.email})`;

  const { orders } = await apiGet("/api/orders/my");
  if (!orders.length) {
    ordersEl.innerHTML = `<p class="muted">Brak zamówień.</p>`;
    return;
  }

  ordersEl.innerHTML = orders.map(o => `
    <div style="padding:12px 0; border-bottom:1px solid var(--border)">
      <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap">
        <strong>Zamówienie #${o.id}</strong>
        <span class="muted">${new Date(o.created_at).toLocaleString("pl-PL")}</span>
      </div>
      <div class="muted">Status: ${o.status}</div>
      <div style="font-weight:900">${formatPrice(o.total_cents)}</div>
    </div>
  `).join("");
}

main().catch(console.error);
