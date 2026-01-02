export function renderFooter() {
  const root = document.getElementById("site-footer");
  if (!root) return;

  const year = new Date().getFullYear();
  root.innerHTML = `
    <footer class="footer">
      <div class="footer__inner">
        <div>
          <div class="brand">ATMOS<span class="muted">HOME</span></div>
          <p class="muted">Projekt studencki — mini sklep internetowy.</p>
        </div>
        <div class="row gap" style="flex-wrap:wrap">
          <a class="link" href="/shop.html">Sklep</a>
          <a class="link" href="/about.html">O nas</a>
          <a class="link" href="/contact.html">Kontakt</a>
        </div>
        <div class="muted">© ${year}</div>
      </div>
    </footer>
  `;
}
