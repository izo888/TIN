const KEY = "mini_shop_cart_v1";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function setCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart:change"));
}

export function addToCart(product, qty = 1) {
  const items = getCart();
  const found = items.find(i => i.productId === product.id);
  if (found) found.qty += qty;
  else items.push({ productId: product.id, name: product.name, price_cents: product.price_cents, image_url: product.image_url, qty });
  setCart(items);
}

export function updateQty(productId, qty) {
  const items = getCart();
  const it = items.find(i => i.productId === productId);
  if (!it) return;
  it.qty = Math.max(1, qty | 0);
  setCart(items);
}

export function removeFromCart(productId) {
  setCart(getCart().filter(i => i.productId !== productId));
}

export function clearCart() {
  setCart([]);
}

export function cartCount() {
  return getCart().reduce((s, i) => s + (i.qty || 0), 0);
}

export function cartTotalCents() {
  return getCart().reduce((s, i) => s + (i.price_cents * (i.qty || 0)), 0);
}
