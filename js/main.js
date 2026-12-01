/* KANSO demo store — interactions */

/* ---------- helpers ---------- */

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function cardHTML(p) {
  return `
    <a class="card" href="product.html?id=${p.id}">
      <div class="card-img">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-meta">
        <span class="card-cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <span class="price">${fmt(p.price)}</span>
      </div>
    </a>`;
}

/* ---------- home slots ---------- */

function renderSlots() {
  const best = $('#best');
  const bestSlot = $('[data-slot="bestsellers"]');
  if (bestSlot) bestSlot.innerHTML = PRODUCTS.filter(p => p.badge === 'Best Seller').slice(0, 4).map(cardHTML).join('');

  const newSlot = $('[data-slot="newarrivals"]');
  if (newSlot) newSlot.innerHTML = PRODUCTS.filter(p => p.badge === 'New').slice(0, 4).map(cardHTML).join('');
}

/* ---------- collection ---------- */

function renderCollection(filter) {
  const slot = $('[data-slot="collection"]');
  if (!slot) return;
  const list = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  slot.innerHTML = list.map(cardHTML).join('');
}

function initFilters() {
  const bar = $('[data-filters]');
  if (!bar) return;
  let current = 'All';
  const params = new URLSearchParams(location.search);
  const fromCat = params.get('cat');
  if (fromCat && PRODUCTS.some(p => p.cat === fromCat)) current = fromCat;

  bar.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    current = chip.dataset.filter;
    $$('.chip', bar).forEach(c => c.classList.toggle('active', c === chip));
    renderCollection(current);
  });

  const match = $$('.chip', bar).find(c => c.dataset.filter === current);
  if (match) {
    $$('.chip', bar).forEach(c => c.classList.remove('active'));
    match.classList.add('active');
  }
  renderCollection(current);
}

/* ---------- product detail ---------- */

function initProduct() {
  const root = $('[data-product]');
  if (!root) return;
  const params = new URLSearchParams(location.search);
  const p = byId(params.get('id')) || PRODUCTS[0];

  document.title = p.name + ' — KANSO';
  $('[data-product-cat]').textContent = p.cat;
  $('[data-product-name]').textContent = p.name;
  $('[data-product-price]').textContent = fmt(p.price);
  $('[data-product-desc]').textContent = p.desc;
  $('[data-product-details]').textContent = p.details;
  const img = $('[data-product-img]');
  img.src = p.img;
  img.alt = p.name;

  /* variants (visual only) */
  $$('.chip.variant', root).forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip.variant', root).forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  /* qty stepper */
  let qty = 1;
  const qtyEl = $('[data-qty]');
  $('[data-qty-minus]').addEventListener('click', () => { qty = Math.max(1, qty - 1); qtyEl.textContent = qty; });
  $('[data-qty-plus]').addEventListener('click', () => { qty = Math.min(99, qty + 1); qtyEl.textContent = qty; });

  /* add to cart */
  $('[data-add-to-cart]').addEventListener('click', () => {
    addToCart(p.id, qty);
    toast('Added to bag');
  });

  /* related */
  const relatedSlot = $('[data-slot="related"]');
  if (relatedSlot) {
    const related = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat)
      .concat(PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat))
      .slice(0, 4);
    relatedSlot.innerHTML = related.map(cardHTML).join('');
  }
}

/* ---------- cart ---------- */

let cart = [];
try { cart = JSON.parse(localStorage.getItem('kanso-cart') || '[]'); } catch (e) { cart = []; }

function saveCart() { localStorage.setItem('kanso-cart', JSON.stringify(cart)); }

function addToCart(id, qty) {
  const found = cart.find(item => item.id === id);
  if (found) found.qty += qty;
  else cart.push({ id, qty });
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function cartCount() { return cart.reduce((n, i) => n + i.qty, 0); }
function cartTotal() { return cart.reduce((n, i) => n + i.qty * byId(i.id).price, 0); }

function renderCart() {
  const count = cartCount();
  $$('[data-cart-count]').forEach(el => el.textContent = count);

  const body = $('[data-cart-body]');
  const foot = $('[data-cart-foot]');
  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = '<div class="cart-empty">Your bag is empty.<br>Small upgrades await.</div>';
    foot.innerHTML = '';
    return;
  }

  body.innerHTML = cart.map(item => {
    const p = byId(item.id);
    return `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}">
        <div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${fmt(p.price)}</div>
          <div class="cart-item-qty">
            <button data-minus="${p.id}">−</button>
            <span>${item.qty}</span>
            <button data-plus="${p.id}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-remove="${p.id}">Remove</button>
      </div>`;
  }).join('');

  body.querySelectorAll('[data-minus]').forEach(b => b.addEventListener('click', () => changeQty(b.dataset.minus, -1)));
  body.querySelectorAll('[data-plus]').forEach(b => b.addEventListener('click', () => changeQty(b.dataset.plus, 1)));
  body.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => removeFromCart(b.dataset.remove)));

  foot.innerHTML = `
    <div class="cart-subtotal"><span>Subtotal</span><span>${fmt(cartTotal())}</span></div>
    <div class="cart-ship">Shipping calculated at checkout</div>
    <button class="btn-checkout" disabled>Trial store — checkout disabled</button>
    <div class="cart-disabled-note">Demo only · no payment is collected</div>`;
}

function initCart() {
  renderCart();
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', () => {
    $('[data-cart-drawer]').classList.add('open');
    $('[data-cart-overlay]').classList.add('open');
  }));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  $('[data-cart-overlay]').addEventListener('click', closeCart);
}
function closeCart() {
  $('[data-cart-drawer]').classList.remove('open');
  $('[data-cart-overlay]').classList.remove('open');
}

/* ---------- toast ---------- */

let toastTimer;
function toast(msg) {
  const el = $('[data-toast]');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- newsletter ---------- */

function initNewsletter() {
  const form = $('[data-newsletter]');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.reset();
    toast('Subscribed — thanks! (demo only)');
  });
}

/* ---------- boot ---------- */

renderSlots();
initFilters();
initProduct();
initCart();
initNewsletter();
