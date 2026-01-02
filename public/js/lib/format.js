export function formatPrice(cents) {
  const zl = (cents / 100).toFixed(2).replace(".", ",");
  return `${zl} zł`;
}

export function qs(name) {
  return new URLSearchParams(location.search).get(name);
}
