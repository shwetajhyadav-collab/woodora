/* Livorademo storefront.
   Demo accounts and orders are stored in this browser only.
   Do not use this localStorage authentication for real customers. */

const PRODUCTS = [
  { id: 1, name: "Executive Office Chair", category: "office", price: 12500,
    image: "https://images.unsplash.com/photo-1505843490701-5be5d1b9a2f7?auto=format&fit=crop&w=1000&q=85",
    description: "A supportive executive chair with a refined silhouette, cushioned seat and adjustable comfort. A smart choice for a focused home or corporate workspace.",
    material: "Upholstered fabric and metal", dimensions: "Standard ergonomic size" },
  { id: 2, name: "Modern Office Desk", category: "office", price: 18500,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    description: "A spacious work desk with a clean, contemporary profile. Designed to keep your work essentials organised while giving your office a polished look.",
    material: "Engineered wood finish", dimensions: "120 × 60 × 75 cm" },
  { id: 3, name: "Conference Chair", category: "office", price: 7500,
    image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=1000&q=85",
    description: "A versatile meeting-room chair with a simple modern design. Its comfortable shape makes it suitable for conference rooms and collaborative spaces.",
    material: "Fabric and powder-coated metal", dimensions: "Standard meeting chair" },
  { id: 4, name: "Luxury Sofa", category: "home", price: 35000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85",
    description: "A welcoming contemporary sofa with generous seating and a soft, relaxed look. Made to become the centrepiece of your living room.",
    material: "Textured upholstery and wood frame", dimensions: "3-seater, approx. 210 cm" },
  { id: 5, name: "Wooden Coffee Table", category: "home", price: 8500,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1000&q=85",
    description: "A minimal coffee table with a warm wood look. Its versatile design pairs beautifully with modern sofas and relaxed living spaces.",
    material: "Wood finish", dimensions: "Approx. 90 × 50 × 42 cm" },
  { id: 6, name: "Modern Bedroom Bed", category: "home", price: 42000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85",
    description: "A calm, contemporary bed frame designed to bring comfort and understated style to your bedroom. Mattress is not included in this demo listing.",
    material: "Wooden frame", dimensions: "Queen size" },
  { id: 7, name: "Cafe Dining Chair", category: "cafe", price: 4500,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=85",
    description: "A stylish everyday dining chair for cafes, bistros and casual dining spaces. Its versatile shape works with a range of table styles.",
    material: "Moulded seat and wooden legs", dimensions: "Standard dining chair" },
  { id: 8, name: "Cafe Wooden Table", category: "cafe", price: 9500,
    image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1000&q=85",
    description: "A compact cafe table with a warm, inviting finish. Ideal for creating comfortable seating arrangements in coffee shops and small restaurants.",
    material: "Wood finish and metal base", dimensions: "Approx. 75 × 75 × 74 cm" },
  { id: 9, name: "Cafe Lounge Sofa", category: "cafe", price: 22000,
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=1000&q=85",
    description: "A comfortable lounge sofa for cafe corners, reception areas and relaxed conversation spaces. Adds a welcoming touch to hospitality interiors.",
    material: "Upholstered fabric and wood frame", dimensions: "2-seater" }
];

const app = document.getElementById("app");
const nav = document.getElementById("navigation");
const menuToggle = document.getElementById("menuToggle");
const CART_KEY = "Livora_cart_v2";
const USERS_KEY = "woodora_demo_users_v2";
const SESSION_KEY = "Livora_demo_session_v2";
const ORDERS_KEY = "Livora_demo_orders_v2";

let cart = readStore(CART_KEY, []);
let toastTimer;

document.getElementById("year").textContent = new Date().getFullYear();

function readStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}
function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function currentUser() {
  return readStore(SESSION_KEY, null);
}
function loggedIn() {
  return Boolean(currentUser());
}
function money(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}
function cartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}
function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}
function saveCart() {
  writeStore(CART_KEY, cart);
  updateNav();
}
function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  app.focus({ preventScroll: true });
}
function updateNav() {
  const user = currentUser();
  if (!user) {
    nav.innerHTML = `
      <a href="#" onclick="introPage();return false;">Home</a>
      <a href="#about" onclick="introPage();return true;">About</a>
      <a href="#" onclick="loginPage();return false;">Sign In</a>
      <a href="#" onclick="signupPage();return false;">Create Account</a>`;
  } else {
    nav.innerHTML = `
      <a href="#" onclick="homePage();return false;">Home</a>
      <a href="#" onclick="categoryPage('office');return false;">Office</a>
      <a href="#" onclick="categoryPage('home');return false;">Home Furniture</a>
      <a href="#" onclick="categoryPage('cafe');return false;">Café</a>
      <a href="#" onclick="cartPage();return false;">Cart <span class="nav-cart-count">${cartCount()}</span></a>
      <button onclick="logout()">Sign Out</button>`;
  }
}
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}
function setPage(html) {
  app.innerHTML = html;
  closeMenu();
  scrollTop();
}
function introPage() {
  updateNav();
  setPage(`
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">Thoughtful furniture · Beautiful spaces</div>
        <h1>Make room for better living.</h1>
        <p>Discover considered furniture for the places where life happens — from welcoming homes to inspiring offices and lively cafés.</p>
        <div class="hero-actions">
          <button class="btn btn-secondary" onclick="loginPage()">Explore the collection →</button>
          <a class="btn btn-light-outline" href="#about">Our story</a>
        </div>
      </div>
    </section>
    <section class="container" id="about">
      <div class="section-head">
        <div><div class="eyebrow">Welcome to WOODORA</div><h2>Furniture with purpose and personality.</h2></div>
        <p>Design-led pieces for everyday spaces.</p>
      </div>
      <div class="feature-grid">
        <article class="feature-card"><div class="feature-icon">⌂</div><h3>Our story</h3><p>WOODORA is a furniture concept built around comfortable, practical and beautiful spaces.</p></article>
        <article class="feature-card"><div class="feature-icon">✦</div><h3>Our approach</h3><p>We bring together timeless materials, modern silhouettes and thoughtful everyday function.</p></article>
        <article class="feature-card"><div class="feature-icon">▤</div><h3>Our collections</h3><p>Explore furniture ideas for homes, offices and cafés, all in one place.</p></article>
      </div>
      <div class="band" style="margin-top:36px;padding:28px;border-radius:12px;text-align:center">
        <h2 style="margin:0 0 10px">Find your space. Find your style.</h2>
        <p class="muted">Create a demo account to enter the Livora store.</p>
        <button class="btn" onclick="signupPage()">Create your account</button>
      </div>
    </section>`);
}
function loginPage() {
  updateNav();
  setPage(`
    <section class="narrow"><div class="form-card">
      <div class="eyebrow" style="text-align:center">Welcome back</div>
      <h1>Sign in to Livora</h1><p class="form-intro">Sign in to browse collections and manage your cart.</p>
      <form onsubmit="login(event)">
        <div class="field"><label for="loginEmail">Email address</label><input id="loginEmail" type="email" autocomplete="email" required placeholder="you@example.com"></div>
        <div class="field"><label for="loginPassword">Password</label><input id="loginPassword" type="password" autocomplete="current-password" required placeholder="Your password"></div>
        <button class="btn" type="submit">Sign in</button>
      </form>
      <p class="form-switch">New to Livora? <a class="text-link" href="#" onclick="signupPage();return false;">Create an account</a></p>
      <div class="form-note">Demo storefront: accounts are stored only in this browser. Do not use a real or reused password.</div>
    </div></section>`);
}
function signupPage() {
  updateNav();
  setPage(`
    <section class="narrow"><div class="form-card">
      <div class="eyebrow" style="text-align:center">Join the collection</div>
      <h1>Create an account</h1><p class="form-intro">A few details and you can start exploring.</p>
      <form onsubmit="signup(event)">
        <div class="field"><label for="signupName">Full name</label><input id="signupName" autocomplete="name" required maxlength="70" placeholder="Your name"></div>
        <div class="field"><label for="signupEmail">Email address</label><input id="signupEmail" type="email" autocomplete="email" required placeholder="you@example.com"></div>
        <div class="field"><label for="signupPassword">Password (at least 6 characters)</label><input id="signupPassword" type="password" autocomplete="new-password" minlength="6" required placeholder="Create a password"></div>
        <div class="field"><label for="signupConfirm">Confirm password</label><input id="signupConfirm" type="password" autocomplete="new-password" minlength="6" required placeholder="Enter it again"></div>
        <button class="btn" type="submit">Create account</button>
      </form>
      <p class="form-switch">Already registered? <a class="text-link" href="#" onclick="loginPage();return false;">Sign in</a></p>
      <div class="form-note">This is a learning/demo account system using browser storage, not secure production authentication.</div>
    </div></section>`);
}
function signup(event) {
  event.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("signupConfirm").value;
  if (password !== confirm) return notify("The passwords do not match.");
  const users = readStore(USERS_KEY, []);
  if (users.some(user => user.email === email)) return notify("That email already has an account. Please sign in.");
  users.push({ name, email, password });
  writeStore(USERS_KEY, users);
  writeStore(SESSION_KEY, { name, email });
  notify("Your demo account is ready. Welcome!");
  homePage();
}
function login(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const user = readStore(USERS_KEY, []).find(u => u.email === email && u.password === password);
  if (!user) return notify("Email or password not recognised. Check your details or create an account.");
  writeStore(SESSION_KEY, { name: user.name, email: user.email });
  notify("Signed in successfully.");
  homePage();
}
function logout() {
  localStorage.removeItem(SESSION_KEY);
  notify("You have signed out.");
  introPage();
}
const CATEGORY_INFO = {
  office: { title: "Office furniture", subtitle: "Create a workspace that helps you do your best work.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  home: { title: "Home furniture", subtitle: "Comfortable, welcoming pieces for the spaces you love.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" },
  cafe: { title: "Café furniture", subtitle: "Make every coffee, conversation and visit feel special.", image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1200&q=85" }
};
function homePage() {
  if (!loggedIn()) return loginPage();
  const user = currentUser();
  updateNav();
  setPage(`
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">Hello, ${safe(user.name)}</div>
        <h1>Good spaces start with good furniture.</h1>
        <p>Explore our curated collections for home, office and café spaces. Find the right piece for the way you live and work.</p>
        <div class="hero-actions"><button class="btn btn-secondary" onclick="categoryPage('home')">Shop the collection →</button><button class="btn btn-light-outline" onclick="cartPage()">View your cart (${cartCount()})</button></div>
      </div>
    </section>
    <section class="container">
      <div class="section-head"><div><div class="eyebrow">Shop by space</div><h2>Explore our collections</h2></div><p>Three spaces. One considered collection.</p></div>
      <div class="category-grid">
        ${Object.entries(CATEGORY_INFO).map(([key, info]) => `
          <article class="category-card">
            <img src="${info.image}" alt="${safe(info.title)}" loading="lazy">
            <div class="category-info"><div class="eyebrow">${key === "cafe" ? "Hospitality" : key === "home" ? "Living" : "Work"}</div><h3>${info.title}</h3><p>${info.subtitle}</p><button class="btn" onclick="categoryPage('${key}')">Explore ${key === "cafe" ? "café" : key}</button></div>
          </article>`).join("")}
      </div>
    </section>
    <section class="band"><div class="container" style="padding-top:45px;padding-bottom:45px">
      <div class="section-head"><div><div class="eyebrow">The WOODORA difference</div><h2>Designed for everyday living.</h2></div></div>
      <div class="feature-grid">
        <article class="feature-card"><div class="feature-icon">✧</div><h3>Considered design</h3><p>Modern pieces that feel at home in your space.</p></article>
        <article class="feature-card"><div class="feature-icon">⌂</div><h3>Spaces made better</h3><p>Collections for working, relaxing and gathering.</p></article>
        <article class="feature-card"><div class="feature-icon">♡</div><h3>Easy browsing</h3><p>Explore products and keep your selections in one cart.</p></article>
      </div>
    </div></section>`);
}
function productCard(product) {
  return `<article class="product-card">
    <img src="${product.image}" alt="${safe(product.name)}" loading="lazy">
    <div class="product-info">
      <div class="eyebrow">${safe(product.category)} furniture</div>
      <h3>${safe(product.name)}</h3>
      <p>${safe(product.description.slice(0, 90))}…</p>
      <div class="price">${money(product.price)}</div>
      <button class="btn" onclick="productDetails(${product.id})">View details</button>
    </div>
  </article>`;
}
function categoryPage(category) {
  if (!loggedIn()) return loginPage();
  const info = CATEGORY_INFO[category];
  if (!info) return homePage();
  const items = PRODUCTS.filter(p => p.category === category);
  updateNav();
  setPage(`
    <div class="page-heading"><div class="eyebrow">WOODORA collection</div><h1>${info.title}</h1><p>${info.subtitle}</p></div>
    <section class="container">
      <div class="breadcrumb"><button onclick="homePage()">Home</button> / ${info.title}</div>
      <div class="product-grid">${items.map(productCard).join("")}</div>
    </section>`);
}
function productDetails(id) {
  if (!loggedIn()) return loginPage();
  const product = PRODUCTS.find(p => p.id === Number(id));
  if (!product) return homePage();
  updateNav();
  setPage(`
    <section class="container">
      <div class="breadcrumb"><button onclick="homePage()">Home</button> / <button onclick="categoryPage('${product.category}')">${CATEGORY_INFO[product.category].title}</button> / ${safe(product.name)}</div>
      <div class="product-detail">
        <img src="${product.image}" alt="${safe(product.name)}">
        <div>
          <div class="eyebrow">${safe(product.category)} furniture</div>
          <h1>${safe(product.name)}</h1>
          <div class="price">${money(product.price)}</div>
          <p class="description">${safe(product.description)}</p>
          <div class="detail-meta"><p><strong>Material:</strong> ${safe(product.material)}</p><p><strong>Dimensions:</strong> ${safe(product.dimensions)}</p><p><strong>Availability:</strong> Demo listing</p></div>
          <div class="detail-actions">
            <button class="btn" onclick="addToCart(${product.id})">Add to cart</button>
            <button class="btn btn-secondary" onclick="buyNow(${product.id})">Buy now</button>
          </div>
          <p class="muted" style="font-size:12px;margin-top:16px">Buy now takes you directly to checkout. Payment is simulated in this demo.</p>
        </div>
      </div>
    </section>`);
}
function addToCart(id, goToCart = true) {
  if (!loggedIn()) return loginPage();
  const product = PRODUCTS.find(p => p.id === Number(id));
  if (!product) return;
  const found = cart.find(item => item.id === product.id);
  if (found) found.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  saveCart();
  notify(`${product.name} added to your cart.`);
  if (goToCart) cartPage();
}
function buyNow(id) {
  if (!loggedIn()) return loginPage();
  const product = PRODUCTS.find(p => p.id === Number(id));
  if (!product) return;
  cart = [{ id: product.id, quantity: 1 }];
  saveCart();
  checkoutPage();
}
function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === Number(id));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== Number(id));
  saveCart();
  cartPage();
}
function removeFromCart(id) {
  cart = cart.filter(entry => entry.id !== Number(id));
  saveCart();
  notify("Product removed from your cart.");
  cartPage();
}
function cartPage() {
  if (!loggedIn()) return loginPage();
  updateNav();
  if (!cart.length) {
    setPage(`<section class="container"><div class="empty-state"><div class="empty-icon">🛒</div><h2>Your cart is waiting.</h2><p class="muted">You haven't added any furniture yet.</p><button class="btn" onclick="homePage()">Explore collections</button></div></section>`);
    return;
  }
  setPage(`
    <div class="page-heading"><div class="eyebrow">Your selections</div><h1>Shopping cart</h1><p>Review your furniture before checkout.</p></div>
    <section class="container">
      <div>${cart.map(item => {
        const p = PRODUCTS.find(product => product.id === item.id);
        if (!p) return "";
        return `<article class="cart-row">
          <img src="${p.image}" alt="${safe(p.name)}">
          <div><h3>${safe(p.name)}</h3><p>${money(p.price)} each</p>
            <div class="qty-controls"><button aria-label="Decrease quantity" onclick="changeQuantity(${p.id},-1)">−</button><strong>${item.quantity}</strong><button aria-label="Increase quantity" onclick="changeQuantity(${p.id},1)">+</button></div>
          </div>
          <div class="cart-row-side"><strong>${money(p.price * item.quantity)}</strong><br><button class="btn btn-danger btn-small" style="margin-top:10px" onclick="removeFromCart(${p.id})">Remove</button></div>
        </article>`;
      }).join("")}</div>
      <div class="cart-summary">
        <div class="summary-line"><span>Items (${cartCount()})</span><strong>${money(cartTotal())}</strong></div>
        <div class="summary-line"><span>Delivery</span><span>Calculated at checkout</span></div>
        <div class="summary-line summary-total"><span>Subtotal</span><span>${money(cartTotal())}</span></div>
        <button class="btn" style="width:100%;margin-top:15px" onclick="checkoutPage()">Proceed to checkout</button>
        <button class="btn btn-outline" style="width:100%;margin-top:9px" onclick="homePage()">Continue shopping</button>
      </div>
    </section>`);
}
function checkoutPage() {
  if (!loggedIn()) return loginPage();
  if (!cart.length) return cartPage();
  const user = currentUser();
  updateNav();
  setPage(`
    <div class="page-heading"><div class="eyebrow">Almost there</div><h1>Checkout</h1><p>Enter delivery details to place your demo order.</p></div>
    <section class="narrow">
      <div class="form-card">
        <h2>Delivery information</h2>
        <p class="form-intro">Your order summary is shown below.</p>
        <form onsubmit="placeOrder(event)">
          <div class="form-grid">
            <div class="field full"><label for="checkoutName">Full name</label><input id="checkoutName" required maxlength="80" value="${safe(user.name)}"></div>
            <div class="field full"><label for="checkoutEmail">Email address</label><input id="checkoutEmail" type="email" required value="${safe(user.email)}"></div>
            <div class="field full"><label for="checkoutPhone">Phone number</label><input id="checkoutPhone" type="tel" required pattern="[0-9+() -]{8,18}" placeholder="Your contact number"></div>
            <div class="field full"><label for="checkoutAddress">Street address</label><textarea id="checkoutAddress" required maxlength="300" placeholder="House / flat, street, area"></textarea></div>
            <div class="field"><label for="checkoutCity">City</label><input id="checkoutCity" required></div>
            <div class="field"><label for="checkoutPin">PIN code</label><input id="checkoutPin" required pattern="[0-9]{6}" inputmode="numeric" maxlength="6"></div>
            <div class="field full"><label for="checkoutPayment">Payment method (demo)</label><select id="checkoutPayment" required><option value="Cash on delivery (demo)">Cash on delivery (demo)</option><option value="Online payment (not connected)">Online payment (not connected)</option></select></div>
          </div>
          <div class="cart-summary" style="max-width:none;margin:8px 0 20px">
            <div class="summary-line"><span>Products (${cartCount()} items)</span><strong>${money(cartTotal())}</strong></div>
            <div class="summary-line"><span>Delivery charge</span><strong>Free (demo)</strong></div>
            <div class="summary-line summary-total"><span>Order total</span><span>${money(cartTotal())}</span></div>
          </div>
          <button class="btn" type="submit">Place demo order · ${money(cartTotal())}</button>
        </form>
        <div class="form-note">This checkout does not collect payment or send a real order to a store. It creates a local demo order in this browser.</div>
      </div>
    </section>`);
}
function placeOrder(event) {
  event.preventDefault();
  if (!cart.length) return cartPage();
  const order = {
    number: "WD" + Date.now().toString().slice(-9),
    date: new Date().toISOString(),
    customer: {
      name: document.getElementById("checkoutName").value.trim(),
      email: document.getElementById("checkoutEmail").value.trim(),
      phone: document.getElementById("checkoutPhone").value.trim(),
      address: document.getElementById("checkoutAddress").value.trim(),
      city: document.getElementById("checkoutCity").value.trim(),
      pin: document.getElementById("checkoutPin").value.trim()
    },
    payment: document.getElementById("checkoutPayment").value,
    items: cart.map(item => ({ ...item })),
    total: cartTotal()
  };
  const orders = readStore(ORDERS_KEY, []);
  orders.push(order);
  writeStore(ORDERS_KEY, orders);
  cart = [];
  saveCart();
  orderSuccess(order);
}
function orderSuccess(order) {
  updateNav();
  setPage(`
    <section class="container"><div class="order-success">
      <div class="success-mark">✓</div>
      <div class="eyebrow">Order placed</div>
      <h1 style="color:var(--navy)">Thank you, ${safe(order.customer.name)}!</h1>
      <p class="muted">Your demo order has been recorded in this browser.</p>
      <div class="order-number">Order number: ${safe(order.number)}</div>
      <div class="panel" style="padding:22px;text-align:left">
        <div class="summary-line"><span>Order total</span><strong>${money(order.total)}</strong></div>
        <div class="summary-line"><span>Payment selection</span><strong>${safe(order.payment)}</strong></div>
        <div class="summary-line"><span>Deliver to</span><strong>${safe(order.customer.city)} · ${safe(order.customer.pin)}</strong></div>
        <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
        ${order.items.map(item => {
          const p = PRODUCTS.find(product => product.id === item.id);
          return p ? `<div class="summary-line"><span>${safe(p.name)} × ${item.quantity}</span><strong>${money(p.price * item.quantity)}</strong></div>` : "";
        }).join("")}
      </div>
      <p class="muted" style="font-size:13px;margin:18px 0">No payment was processed and no physical order was sent to a seller.</p>
      <button class="btn" onclick="homePage()">Continue shopping</button>
      <button class="btn btn-outline" onclick="orderHistoryPage()">View my demo orders</button>
    </div></section>`);
}
function orderHistoryPage() {
  if (!loggedIn()) return loginPage();
  const user = currentUser();
  const orders = readStore(ORDERS_KEY, []).filter(o => o.customer.email.toLowerCase() === user.email.toLowerCase()).reverse();
  updateNav();
  setPage(`
    <div class="page-heading"><div class="eyebrow">Your account</div><h1>My demo orders</h1><p>Orders placed in this browser using this account.</p></div>
    <section class="container">
      ${orders.length ? orders.map(order => `<article class="panel" style="padding:20px;margin-bottom:14px">
        <div class="summary-line"><strong>${safe(order.number)}</strong><strong>${money(order.total)}</strong></div>
        <p class="muted" style="font-size:13px">${new Date(order.date).toLocaleString("en-IN")}</p>
        ${order.items.map(item => { const p = PRODUCTS.find(x => x.id === item.id); return p ? `<p>${safe(p.name)} × ${item.quantity}</p>` : ""; }).join("")}
        <p class="muted" style="font-size:13px">Payment: ${safe(order.payment)}</p>
      </article>`).join("") : `<div class="empty-state"><h2>No orders yet</h2><p class="muted">Your demo orders will appear here after checkout.</p><button class="btn" onclick="homePage()">Browse furniture</button></div>`}
    </section>`);
}

// Start at the introduction page. Existing demo session is retained between visits.
if (loggedIn()) homePage();
else introPage();
