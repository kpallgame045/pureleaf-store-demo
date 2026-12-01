const PRODUCTS = [
  {
    id: 1,
    name: "15% Vitamin C Glow Face Serum",
    category: "Face Care",
    size: "30 ml",
    price: 549,
    mrp: 699,
    rating: "4.8",
    reviews: 412,
    bg: "#fef3c7",
    bottleColor: "#f59e0b",
    shape: "dropper",
    image: "assets/vitamin-c-serum.png",
    description:
      "Lightweight daily serum with Vitamin C and Mandarin extract to brighten dull skin and fade dark spots."
  },
  {
    id: 2,
    name: "Green Tea Pore Cleansing Face Wash",
    category: "Face Care",
    size: "100 ml",
    price: 325,
    mrp: 399,
    rating: "4.7",
    reviews: 318,
    bg: "#dcfce7",
    bottleColor: "#16a34a",
    shape: "tube",
    description:
      "Soap-free gentle gel cleanser enriched with green tea and glycolic acid to control excess oil without drying."
  },
  {
    id: 3,
    name: "Onion & Keratin Hair Fall Control Oil",
    category: "Hair Care",
    size: "150 ml",
    price: 399,
    mrp: 499,
    rating: "4.6",
    reviews: 520,
    bg: "#f3e8ff",
    bottleColor: "#7e22ce",
    shape: "bottle",
    description:
      "Nourishing scalp oil blended with Red Onion seed extract, Brahmi, and Bhringraj to strengthen roots."
  },
  {
    id: 4,
    name: "Niacinamide & Rice Water Moisturizer",
    category: "Face Care",
    size: "50 g",
    price: 449,
    mrp: 549,
    rating: "4.9",
    reviews: 274,
    bg: "#e0f2fe",
    bottleColor: "#0284c7",
    shape: "jar",
    description:
      "Oil-free gel cream with 2% Niacinamide and fermented Rice Water for smooth, hydrated, glass-like skin."
  },
  {
    id: 5,
    name: "Ubtan Turmeric & Saffron Face Mask",
    category: "Face Care",
    size: "100 g",
    price: 429,
    mrp: 499,
    rating: "4.7",
    reviews: 196,
    bg: "#ffedd5",
    bottleColor: "#ea580c",
    shape: "jar",
    description:
      "Traditional tan-removal clay mask crafted with turmeric, saffron, and sandalwood for an instant fresh glow."
  },
  {
    id: 6,
    name: "Ultra Light Matte Sunscreen SPF 50",
    category: "Sun Care",
    size: "50 g",
    price: 449,
    mrp: 529,
    rating: "4.8",
    reviews: 389,
    bg: "#fef9c3",
    bottleColor: "#ca8a04",
    shape: "tube",
    description:
      "Zero white-cast PA+++ broad-spectrum sunscreen with carrot seed and hyaluronic acid for daily protection."
  },
  {
    id: 7,
    name: "Rosemary & Biotin Thickening Shampoo",
    category: "Hair Care",
    size: "250 ml",
    price: 349,
    mrp: 425,
    rating: "4.6",
    reviews: 241,
    bg: "#dcfce7",
    bottleColor: "#15803d",
    shape: "bottle",
    description:
      "Sulfate-free daily shampoo infused with rosemary oil and biotin to boost hair volume and reduce breakage."
  },
  {
    id: 8,
    name: "Shea Butter & Vanilla Body Lotion",
    category: "Body Care",
    size: "200 ml",
    price: 375,
    mrp: 450,
    rating: "4.8",
    reviews: 165,
    bg: "#fce7f3",
    bottleColor: "#be185d",
    shape: "bottle",
    description:
      "Deep-moisturizing, non-greasy body lotion with raw shea butter and warm vanilla notes for 24-hour softness."
  }
];

const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_FEE = 49;

let state = {
  category: "All",
  search: "",
  sort: "featured",
  discountRate: 0,
  promoCode: "",
  cart: JSON.parse(localStorage.getItem("pureleaf_cart") || "[]")
};

// DOM Elements
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const categoryPills = document.getElementById("categoryPills");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const shippingBar = document.getElementById("shippingBar");
const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoMsg = document.getElementById("promoMsg");
const subtotalVal = document.getElementById("subtotalVal");
const discountVal = document.getElementById("discountVal");
const shippingVal = document.getElementById("shippingVal");
const totalVal = document.getElementById("totalVal");
const checkoutBtn = document.getElementById("checkoutBtn");

const quickViewModal = document.getElementById("quickViewModal");
const qvBody = document.getElementById("qvBody");
const closeQvBtn = document.getElementById("closeQvBtn");

const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");
const orderSuccess = document.getElementById("orderSuccess");
const orderSuccessText = document.getElementById("orderSuccessText");
const doneOrderBtn = document.getElementById("doneOrderBtn");

const offerPopupModal = document.getElementById("offerPopupModal");
const openOfferPopupBtn = document.getElementById("openOfferPopupBtn");
const heroOfferBtn = document.getElementById("heroOfferBtn");
const closeOfferBtn = document.getElementById("closeOfferBtn");
const copyCouponBtn = document.getElementById("copyCouponBtn");

const toastEl = document.getElementById("toast");

function buildProductSvg(product) {
  const c = product.bottleColor;
  if (product.shape === "jar") {
    return `
      <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
        <rect x="24" y="24" width="48" height="12" rx="4" fill="#374151" />
        <rect x="20" y="36" width="56" height="40" rx="10" fill="${c}" opacity="0.9" />
        <rect x="28" y="48" width="40" height="16" rx="4" fill="#ffffff" opacity="0.88" />
      </svg>`;
  }
  if (product.shape === "tube") {
    return `
      <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
        <path d="M30 18 L66 18 L60 68 L36 68 Z" fill="${c}" opacity="0.9" />
        <rect x="38" y="68" width="20" height="12" rx="3" fill="#374151" />
        <rect x="36" y="34" width="24" height="18" rx="3" fill="#ffffff" opacity="0.88" />
      </svg>`;
  }
  if (product.shape === "dropper") {
    return `
      <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
        <rect x="42" y="14" width="12" height="14" rx="5" fill="#1f2937" />
        <rect x="38" y="26" width="20" height="8" rx="2" fill="#4b5563" />
        <rect x="30" y="34" width="36" height="46" rx="10" fill="${c}" opacity="0.9" />
        <rect x="35" y="46" width="26" height="20" rx="4" fill="#ffffff" opacity="0.88" />
      </svg>`;
  }
  return `
    <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
      <rect x="40" y="16" width="16" height="14" rx="3" fill="#374151" />
      <rect x="28" y="30" width="40" height="50" rx="12" fill="${c}" opacity="0.9" />
      <rect x="34" y="44" width="28" height="22" rx="4" fill="#ffffff" opacity="0.88" />
    </svg>`;
}

function renderProductVisual(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name}" class="product-photo" />`;
  }
  return buildProductSvg(product);
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  if (list.length === 0) {
    productGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  productGrid.innerHTML = list
    .map((p) => {
      const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
      return `
        <article class="product-card">
          <div class="product-art" style="background:${p.bg}" onclick="openQuickView(${p.id})">
            <span class="badge-off">${discountPct}% OFF</span>
            ${renderProductVisual(p)}
          </div>
          <div class="product-body">
            <span class="product-cat">${p.category}</span>
            <h3 class="product-title" onclick="openQuickView(${p.id})">${p.name}</h3>
            <p class="product-meta">${p.size} &bull; ★ ${p.rating} (${p.reviews})</p>
            <div class="price-row">
              <span class="price-now">₹${p.price}</span>
              <span class="price-mrp">₹${p.mrp}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">
                Add to Cart
              </button>
              <button type="button" class="btn btn-outline btn-sm" onclick="openQuickView(${p.id})">
                View
              </button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function saveCart() {
  localStorage.setItem("pureleaf_cart", JSON.stringify(state.cart));
}

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = state.discountRate > 0 ? Math.round(subtotal * state.discountRate) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  return { subtotal, discount, shipping, total };
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-state">Your cart is empty. Add products to test checkout.</p>`;
  } else {
    cartItemsEl.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>₹${item.price} &times; ${item.qty} = ₹${item.price * item.qty}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          <button type="button" class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>`
      )
      .join("");
  }

  const { subtotal, discount, shipping, total } = getCartTotals();
  subtotalVal.textContent = `₹${subtotal}`;
  discountVal.textContent = `-₹${discount}`;
  shippingVal.textContent = shipping === 0 ? "FREE" : `₹${shipping}`;
  totalVal.textContent = `₹${total}`;
  checkoutTotal.textContent = `₹${total}`;
  checkoutBtn.disabled = state.cart.length === 0;

  if (subtotal === 0) {
    shippingBar.textContent = `Free shipping on orders above ₹${FREE_SHIPPING_THRESHOLD}`;
  } else if (subtotal - discount >= FREE_SHIPPING_THRESHOLD) {
    shippingBar.textContent = "Yay! You unlocked FREE shipping.";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - (subtotal - discount);
    shippingBar.textContent = `Add ₹${remaining} more for FREE shipping`;
  }
}

window.addToCart = function (id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const existing = state.cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added "${product.name}" to cart`);
};

window.updateQty = function (id, delta) {
  const item = state.cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== id);
  }
  saveCart();
  renderCart();
};

window.removeItem = function (id) {
  state.cart = state.cart.filter((c) => c.id !== id);
  saveCart();
  renderCart();
};

window.openQuickView = function (id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  qvBody.innerHTML = `
    <div class="qv-art" style="background:${p.bg}">${renderProductVisual(p)}</div>
    <span class="product-cat">${p.category} &bull; ${p.size}</span>
    <h2 id="qvTitle">${p.name}</h2>
    <p style="color:#6b7280;font-size:0.92rem;">${p.description}</p>
    <div class="price-row" style="margin:0;">
      <span class="price-now">₹${p.price}</span>
      <span class="price-mrp">₹${p.mrp}</span>
    </div>
    <button type="button" class="btn btn-primary btn-full" onclick="addToCart(${p.id}); closeQuickView();">
      Add to Cart — ₹${p.price}
    </button>
  `;
  quickViewModal.classList.remove("hidden");
};

window.closeQuickView = function () {
  quickViewModal.classList.add("hidden");
};

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.classList.remove("hidden");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.classList.add("hidden");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2200);
}

// Event Listeners
categoryPills.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;
  categoryPills.querySelectorAll(".pill").forEach((el) => el.classList.remove("active"));
  btn.classList.add("active");
  state.category = btn.dataset.category;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

applyPromoBtn.addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();
  if (code === "GLOW20") {
    state.discountRate = 0.2;
    state.promoCode = "GLOW20";
    promoMsg.textContent = "Coupon GLOW20 applied (20% OFF)!";
    renderCart();
  } else if (code === "GLOW10") {
    state.discountRate = 0.1;
    state.promoCode = "GLOW10";
    promoMsg.textContent = "Coupon GLOW10 applied (10% OFF)!";
    renderCart();
  } else {
    state.discountRate = 0;
    state.promoCode = "";
    promoMsg.textContent = "Invalid code. Try GLOW20.";
    renderCart();
  }
});

closeQvBtn.addEventListener("click", closeQuickView);
quickViewModal.addEventListener("click", (e) => {
  if (e.target === quickViewModal) closeQuickView();
});

checkoutBtn.addEventListener("click", () => {
  closeCart();
  checkoutForm.classList.remove("hidden");
  orderSuccess.classList.add("hidden");
  checkoutModal.classList.remove("hidden");
});

closeCheckoutBtn.addEventListener("click", () => checkoutModal.classList.add("hidden"));

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const method = document.getElementById("payMethod").value;
  const { total } = getCartTotals();
  const orderId = "PL" + Math.floor(100000 + Math.random() * 900000);

  orderSuccessText.textContent = `Thank you, ${name}! Demo Order #${orderId} for ₹${total} (${method}) has been confirmed.`;
  checkoutForm.classList.add("hidden");
  orderSuccess.classList.remove("hidden");

  state.cart = [];
  state.discountRate = 0;
  state.promoCode = "";
  saveCart();
  renderCart();
});

doneOrderBtn.addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

// Offer Pop-up Modal
function openOfferModal() {
  offerPopupModal.classList.remove("hidden");
}
openOfferPopupBtn.addEventListener("click", openOfferModal);
heroOfferBtn.addEventListener("click", openOfferModal);
closeOfferBtn.addEventListener("click", () => offerPopupModal.classList.add("hidden"));
offerPopupModal.addEventListener("click", (e) => {
  if (e.target === offerPopupModal) offerPopupModal.classList.add("hidden");
});
copyCouponBtn.addEventListener("click", () => {
  promoInput.value = "GLOW20";
  state.discountRate = 0.2;
  state.promoCode = "GLOW20";
  promoMsg.textContent = "Coupon GLOW20 applied (20% OFF)!";
  renderCart();
  offerPopupModal.classList.add("hidden");
  showToast("20% OFF Coupon GLOW20 applied!");
});

// Initial Render
renderProducts();
renderCart();

// Auto-open 20% OFF Offer Pop-up on page load
setTimeout(openOfferModal, 600);
