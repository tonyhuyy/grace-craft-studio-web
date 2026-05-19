/* ============================================
   GRACE CRAFT STUDIO LLC — Shared scripts
   ============================================ */

const CART_KEY = "gracecraft_cart_v1";

/* ---------- CART ---------- */
function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}
function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
  document.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }));
}
function cartCount() { return readCart().reduce((s, it) => s + it.qty, 0); }
function cartSubtotal() {
  return readCart().reduce((s, it) => {
    const unit = (it.salePrice && it.salePrice > 0) ? it.salePrice : it.price;
    return s + unit * it.qty;
  }, 0);
}
function addToCart(productId, variants, qty = 1) {
  const product = findProduct(productId);
  if (!product) return;
  const cart = readCart();
  const variantKey = JSON.stringify(variants || {});
  const existing = cart.find(it => it.id === product.id && JSON.stringify(it.variants) === variantKey);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      slug: product.slug,
      folder: product.folder,
      image: product.images[0],
      price: product.price,
      salePrice: product.salePrice || 0,
      variants: variants || {},
      qty: qty
    });
  }
  writeCart(cart);
  toast(`Added "${product.name}" to cart`);
}
function updateCartItem(index, qty) {
  const cart = readCart();
  if (!cart[index]) return;
  cart[index].qty = Math.max(1, parseInt(qty, 10) || 1);
  writeCart(cart);
}
function removeCartItem(index) {
  const cart = readCart();
  const removed = cart.splice(index, 1);
  writeCart(cart);
  if (removed[0]) toast(`Removed "${removed[0].name}"`);
}
function clearCart() { writeCart([]); }
function updateCartBadge() {
  const c = cartCount();
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = c;
    el.style.display = c > 0 ? "inline-flex" : "none";
  });
}

/* ---------- TOAST ---------- */
function toast(message) {
  let container = document.querySelector(".toast-container-custom");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container-custom";
    document.body.appendChild(container);
  }
  const t = document.createElement("div");
  t.className = "toast-custom";
  t.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>${message}</span>`;
  container.appendChild(t);
  setTimeout(() => {
    t.style.animation = "slideIn .3s ease reverse";
    setTimeout(() => t.remove(), 280);
  }, 2400);
}

/* ---------- HEADER / FOOTER ---------- */
function renderHeader(activePage = "") {
  const links = [
    { key: "home", href: "index.html", label: "Home" },
    { key: "products", href: "products.html", label: "Products" },
    { key: "about", href: "about.html", label: "About Us" },
    { key: "contact", href: "contact.html", label: "Contact Us" }
  ];
  const navItems = links
    .map(l => `<li class="nav-item"><a class="nav-link ${l.key === activePage ? "active" : ""}" href="${l.href}">${l.label}</a></li>`)
    .join("");

  return `
  <div class="top-bar">
    <div class="container d-flex flex-wrap justify-content-between align-items-center">
      <div class="small">
        <span class="me-3"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ${SITE.phone}</span>
        <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> ${SITE.email}</span>
      </div>
      <div class="small d-none d-md-block">Free US shipping on orders over $150</div>
    </div>
  </div>
  <header class="site-header">
    <nav class="navbar navbar-expand-lg">
      <div class="container">
        <a class="navbar-brand" href="index.html">
          GRACE CRAFT
          <small>STUDIO · EYEWEAR FOR MEN</small>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto">${navItems}</ul>
          <a class="cart-badge" href="cart.html" aria-label="Cart">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span>Cart</span>
            <span class="cart-count">0</span>
          </a>
        </div>
      </div>
    </nav>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="row g-5">
        <div class="col-lg-4 col-md-6">
          <div class="brand-name">${SITE.name}</div>
          <p>Modern men's sunglasses — designed for daily wear, travel, driving, and the moments in between. Confidence and comfort, built into every frame.</p>
          <div class="info-line">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <a href="mailto:${SITE.email}">${SITE.email}</a>
          </div>
          <div class="info-line">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <a href="tel:${SITE.phoneRaw}">${SITE.phone}</a>
          </div>
          <div class="info-line">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${SITE.address}</span>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <h5>Information</h5>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="privacy-policy.html">Privacy Policy</a></li>
            <li><a href="shipping-policy.html">Shipping Policy</a></li>
            <li><a href="terms.html">Terms and Conditions</a></li>
            <li><a href="returns-refunds.html">Returns and Refunds Policy</a></li>
          </ul>
        </div>
        <div class="col-lg-5">
          <h5>Join the List</h5>
          <p>Sign up for early access to drops, members-only pricing, and 10% off your first order.</p>
          <form class="subscribe-form" onsubmit="event.preventDefault(); handleSubscribe(this);">
            <input type="email" placeholder="Your email address" required>
            <button type="submit">Subscribe</button>
          </form>
          <p class="small mt-3" style="color:#8a99a8;">We respect your privacy. Unsubscribe anytime.</p>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved. · ${SITE.domain}
      </div>
    </div>
  </footer>`;
}

function handleSubscribe(form) {
  const email = form.querySelector('input[type="email"]').value;
  if (email) {
    toast(`Thanks! ${email} has been subscribed.`);
    form.reset();
  }
}

function mountChrome(activePage = "") {
  const headerSlot = document.getElementById("site-header-slot");
  const footerSlot = document.getElementById("site-footer-slot");
  if (headerSlot) headerSlot.innerHTML = renderHeader(activePage);
  if (footerSlot) footerSlot.innerHTML = renderFooter();
  updateCartBadge();
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.getAttribute("data-page") || "";
  mountChrome(page);
});
