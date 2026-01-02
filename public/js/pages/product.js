import { apiGet } from "../api.js";
import { formatPrice, qs } from "../lib/format.js";
import { addToCart } from "../cart.js";
import { toast } from "../lib/toast.js";

async function main() {
  const id = qs("id");
  const root = document.getElementById("product");
  if (!id || !root) {
    root.innerHTML = `<p class="muted">Brak produktu.</p>`;
    return;
  }

  const { product: p } = await apiGet(`/api/products/${encodeURIComponent(id)}`);

  root.innerHTML = `
    <div class="card product__media">
      <img src="${p.image_url}" alt="${p.name}">
    </div>
    <div class="card product__info">
      <p class="eyebrow">${p.category_name || ""}</p>
      <h1>${p.name}</h1>
      <p class="muted">${formatPrice(p.price_cents)}</p>
      <p class="product__desc">${p.description}</p>
      <div class="row gap">
        <button class="btn btn--primary" id="add">Dodaj do koszyka</button>
        <a class="btn btn--ghost" href="/cart.html">Przejdź do koszyka</a>
      </div>
    </div>
  `;

  document.getElementById("add").addEventListener("click", () => {
    addToCart(p, 1);
    toast("Dodano do koszyka");
  });
}

main().catch(console.error);
