import { getCart, updateQty, removeFromCart, cartTotalCents } from "../cart.js";
import { formatPrice } from "../lib/format.js";

function row(it) {
  return `
    <div class="cart__row">
      <div class="row gap">
        <img src="${it.image_url}" alt="" style="width:54px;height:54px;border-radius:14px;border:1px solid var(--border);object-fit:cover;background:var(--soft)">
        <div>
          <div style="font-weight:700">${it.name}</div>
          <div class="muted">${formatPrice(it.price_cents)}</div>
        </div>
      </div>
      <input class="input" type="number" min="1" value="${it.qty}" data-qty="${it.productId}">
      <div style="font-weight:800">${formatPrice(it.price_cents * it.qty)}</div>
      <button class="btn btn--ghost" aria-label="Usuń" data-remove="${it.productId}">✕</button>
    </div>
  `;
}

function render() {
  const root = document.getElementById("cart");
  const items = getCart();

  if (items.length === 0) {
    root.innerHTML = `
      <div class="card" style="padding:16px">
        <p class="muted">Koszyk jest pusty.</p>
        <a class="btn btn--primary" href="/shop.html">Wróć do sklepu</a>
      </div>
    `;
    return;
  }

  root.innerHTML = `
    <div class="card">
      ${items.map(row).join("")}
      <div style="padding:14px; display:flex; justify-content:space-between; align-items:center; gap:12px">
        <div>
          <div class="muted">Razem</div>
          <div style="font-size:1.2rem; font-weight:900">${formatPrice(cartTotalCents())}</div>
        </div>
        <a class="btn btn--primary" href="/checkout.html">Przejdź do zamówienia</a>
      </div>
    </div>
  `;

  root.addEventListener("input", (e) => {
    const el = e.target.closest("[data-qty]");
    if (!el) return;
    updateQty(Number(el.getAttribute("data-qty")), Number(el.value));
    render();
  });

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (!btn) return;
    removeFromCart(Number(btn.getAttribute("data-remove")));
    render();
  }, { once: true });
}

render();
window.addEventListener("cart:change", render);
