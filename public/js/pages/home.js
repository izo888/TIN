import { apiGet } from "../api.js";
import { formatPrice } from "../lib/format.js";
import { addToCart } from "../cart.js";
import { toast } from "../lib/toast.js";

function productCard(p) {
  return `
    <article class="card">
      <a href="/product.html?id=${encodeURIComponent(p.id)}">
        <div class="pcard__img"><img src="${p.image_url}" alt="${p.name}"></div>
      </a>
      <div class="pcard__body">
        <div class="pcard__name">${p.name}</div>
        <div class="pcard__price">${formatPrice(p.price_cents)}</div>
        <div class="pcard__actions">
          <a class="btn btn--ghost" href="/product.html?id=${encodeURIComponent(p.id)}">Szczegóły</a>
          <button class="btn btn--primary" data-add="${p.id}">Dodaj</button>
        </div>
      </div>
    </article>
  `;
}

function bestsellerCard(p) {
  return `
    <article class="bcard">
      <a href="/product.html?id=${encodeURIComponent(p.id)}">
        <img class="bcard__img" src="${p.image_url}" alt="${p.name}">
      </a>

      <div class="bcard__tag">Bestsellery</div>
      <h3 class="bcard__name">${p.name}</h3>
      <div class="bcard__price">${formatPrice(p.price_cents)}</div>

      <button class="btn btn--hotpink" data-best-add="${p.id}">
        DODAJ DO KOSZYKA
      </button>
    </article>
  `;
}

async function main() {
  // NOWOŚCI (to co już miałeś)
  const homeRoot = document.getElementById("home-products");
  if (homeRoot) {
    const { products } = await apiGet("/api/products");
    const top = products.slice(0, 3);
    homeRoot.innerHTML = top.map(productCard).join("");

    homeRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      const id = Number(btn.getAttribute("data-add"));
      const p = top.find(x => x.id === id);
      if (!p) return;
      addToCart(p, 1);
      toast("Dodano do koszyka");
    });
  }

  // BESTSELLERY
  const bestRoot = document.getElementById("bestsellers-grid");
  if (bestRoot) {
    const { products: bests } = await apiGet("/api/products/meta/bestsellers");
    const show = bests.slice(0, 4); // 4 jak na screenie
    bestRoot.innerHTML = show.map(bestsellerCard).join("");

    bestRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-best-add]");
      if (!btn) return;
      const id = Number(btn.getAttribute("data-best-add"));
      const p = show.find(x => x.id === id);
      if (!p) return;
      addToCart(p, 1);
      toast("Dodano do koszyka");
    });
  }
}

main().catch(console.error);
