import { cartCount } from "../cart.js";
import { me, logout } from "../auth.js";

function headerTemplate({ user, count }) {
  return `
    <header class="header">
      <div class="header__inner">
        <a class="brand" href="/index.html">ATMOS<span class="muted">HOME</span></a>

        <nav class="nav" aria-label="Nawigacja">
          <a href="/shop.html">Sklep</a>
          <a href="/about.html">O nas</a>
          <a href="/contact.html">Kontakt</a>
          ${user ? `<a href="/account.html">Moje konto</a>` : `<a href="/login.html">Logowanie</a>`}
          <a href="/cart.html">Koszyk <span class="badge" id="cart-badge">${count}</span></a>
          ${user ? `<button class="btn btn--ghost" id="logout-btn" type="button">Wyloguj</button>` : ``}
        </nav>
      </div>
    </header>
  `;
}

export async function renderHeader() {
  const root = document.getElementById("site-header");
  if (!root) return;

  let user = null;
  try {
    const r = await me();
    user = r.user;
  } catch {}

  root.innerHTML = headerTemplate({ user, count: cartCount() });

  window.addEventListener("cart:change", () => {
    const badge = document.getElementById("cart-badge");
    if (badge) badge.textContent = String(cartCount());
  });

  const btn = document.getElementById("logout-btn");
  if (btn) {
    btn.addEventListener("click", async () => {
      await logout();
      location.href = "/index.html";
    });
  }
}
