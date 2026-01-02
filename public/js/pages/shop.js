import { apiGet } from "../api.js";
import { formatPrice } from "../lib/format.js";
import { addToCart } from "../cart.js";
import { toast } from "../lib/toast.js";

const els = {
  q: document.getElementById("q"),
  category: document.getElementById("category"),
  reset: document.getElementById("reset"),
  products: document.getElementById("products"),
};

function productCard(p) {
  return `
    <article class="card">
      <a href="/product.html?id=${encodeURIComponent(p.id)}">
        <div class="pcard__img"><img src="${p.image_url}" alt="${p.name}"></div>
      </a>
      <div class="pcard__body">
        <div class="pcard__name">${p.name}</div>
        <div class="muted">${p.category_name || ""}</div>
        <div class="pcard__price">${formatPrice(p.price_cents)}</div>
        <div class="pcard__actions">
          <a class="btn btn--ghost" href="/product.html?id=${encodeURIComponent(p.id)}">Szczegóły</a>
          <button class="btn btn--primary" data-add="${p.id}">Dodaj</button>
        </div>
      </div>
    </article>
  `;
}

async function loadCategories() {
  const { categories } = await apiGet("/api/products/meta/categories");
  for (const c of categories) {
    const opt = document.createElement("option");
    opt.value = c.slug;
    opt.textContent = c.name;
    els.category.appendChild(opt);
  }
}

async function loadProducts() {
  const params = new URLSearchParams();
  if (els.category.value) params.set("category", els.category.value);
  if (els.q.value.trim()) params.set("q", els.q.value.trim());

  const { products } = await apiGet(`/api/products?${params.toString()}`);
  els.products.innerHTML = products.map(productCard).join("");

  els.products.onclick = (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = Number(btn.getAttribute("data-add"));
    const p = products.find(x => x.id === id);
    if (!p) return;
    addToCart(p, 1);
    toast("Dodano do koszyka");
  };
}

function wire() {
  els.q.addEventListener("input", () => loadProducts().catch(console.error));
  els.category.addEventListener("change", () => loadProducts().catch(console.error));
  els.reset.addEventListener("click", () => {
    els.q.value = "";
    els.category.value = "";
    loadProducts().catch(console.error);
  });
}

async function main() {
  await loadCategories();
  wire();
  await loadProducts();
}

main().catch(console.error);
