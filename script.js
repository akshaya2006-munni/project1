// SmartCart storefront interactions and local-only demo data.
const products = [
  {id:1,name:"Everyday Wireless Headphones",category:"Electronics",price:64.99,oldPrice:89.99,rating:4.8,reviews:128,badge:"BESTSELLER",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"The Weekend Tote",category:"Fashion",price:38.00,oldPrice:48.00,rating:4.7,reviews:86,badge:"LOVED",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Glow Ritual Face Serum",category:"Beauty Products",price:24.50,oldPrice:32.00,rating:4.9,reviews:204,badge:"NEW",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Ceramic Table Lamp",category:"Home Appliances",price:52.00,oldPrice:68.00,rating:4.6,reviews:73,badge:"COZY PICK",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Cloud Walk Sneakers",category:"Footwear",price:72.00,oldPrice:95.00,rating:4.8,reviews:156,badge:"BESTSELLER",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Little Gold Hoops",category:"Accessories",price:29.00,oldPrice:39.00,rating:4.7,reviews:92,badge:"GIFT PICK",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Instant Film Camera",category:"Electronics",price:89.00,oldPrice:115.00,rating:4.8,reviews:117,badge:"STAFF PICK",image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Sunday Cotton Shirt",category:"Fashion",price:46.00,oldPrice:58.00,rating:4.5,reviews:61,badge:"EASY LIVING",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80"},
  {id:9,name:"Daily Dew Moisturizer",category:"Beauty Products",price:21.00,oldPrice:28.00,rating:4.9,reviews:182,badge:"CUSTOMER LOVE",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80"},
  {id:10,name:"Morning Pour Kettle",category:"Home Appliances",price:58.00,oldPrice:74.00,rating:4.6,reviews:98,badge:"DESIGN PICK",image:"https://images.unsplash.com/photo-1570993492881-25240ce854f4?auto=format&fit=crop&w=700&q=80"},
  {id:11,name:"Everywhere Leather Slides",category:"Footwear",price:42.00,oldPrice:56.00,rating:4.5,reviews:49,badge:"ON THE GO",image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80"},
  {id:12,name:"The Daily Carry Watch",category:"Accessories",price:78.00,oldPrice:98.00,rating:4.7,reviews:134,badge:"TIMELESS",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"}
];
const categories = [
  {name:"Electronics",image:"https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=75"},
  {name:"Fashion",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=75"},
  {name:"Beauty Products",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=75"},
  {name:"Home Appliances",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=75"},
  {name:"Footwear",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=75"},
  {name:"Accessories",image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=500&q=75"}
];

const CART_KEY = "smartcart_cart";
const USER_KEY = "smartcart_user";
let cart = loadCart();
let activeCategory = "all";
let toastTimer;
const productGrid = document.getElementById("productGrid");
const categoryGrid = document.getElementById("categoryGrid");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  } catch (error) {
    console.warn("Could not read saved cart:", error);
    return [];
  }
}
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {style:"currency",currency:"USD"}).format(price);
}
function renderCategories() {
  categoryGrid.innerHTML = categories.map(category => `<button class="category-card" type="button" data-category="${category.name}" aria-label="Shop ${category.name}"><span class="category-photo" style="background-image:url('${category.image}')"></span><span class="category-label">${category.name}<span>↗</span></span></button>`).join("");
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.name;
    option.textContent = category.name;
    document.getElementById("categoryFilter").append(option);
  });
}
function getVisibleProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;
  let visible = products.filter(product => {
    const matchesText = product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
    return matchesText && (category === "all" || product.category === category);
  });
  if (sort === "price-low") visible.sort((a,b) => a.price - b.price);
  if (sort === "price-high") visible.sort((a,b) => b.price - a.price);
  if (sort === "rating") visible.sort((a,b) => b.rating - a.rating);
  return visible;
}
function renderProducts() {
  const visible = getVisibleProducts();
  document.getElementById("emptyState").hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  productGrid.innerHTML = visible.map(product => {
    const discount = Math.round((1 - product.price / product.oldPrice) * 100);
    return `<article class="product-card">
      <div class="product-image-wrap"><img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-badge">${product.badge}</span><button class="favorite-button icon-button" type="button" aria-label="Save ${product.name}" aria-pressed="false">♡</button></div>
      <div class="product-info"><p class="product-category">${product.category}</p><h3 class="product-name">${product.name}</h3><div class="product-rating" aria-label="${product.rating} out of 5 stars">★★★★★ <span>${product.rating} (${product.reviews})</span></div><div class="product-price-row"><span class="price">${formatPrice(product.price)}</span><span class="old-price">${formatPrice(product.oldPrice)}</span><span class="discount">${discount}% off</span></div>
      <div class="product-actions"><button class="button button-dark add-button" data-id="${product.id}" type="button">Add to cart</button><button class="button buy-button" data-id="${product.id}" type="button">Buy now ↗</button></div></div>
    </article>`;
  }).join("");
}
function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.reduce((total,item) => total + item.quantity,0);
}
function addToCart(id, quantity = 1) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({id,quantity});
  saveCart();
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function openModal(content) {
  modalContent.innerHTML = content;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}
function renderCart() {
  if (!cart.length) {
    openModal(`<p class="eyebrow">YOUR LITTLE CORNER OF THE INTERNET</p><h2 id="modalTitle">Your cart</h2><div class="cart-empty"><span>♡</span><h3>It’s looking a little empty</h3><p>Your next favorite thing is just around the corner.</p><button class="button button-dark" data-action="continue-shopping" type="button">Find something lovely <span>↗</span></button></div>`);
    return;
  }
  const subtotal = cart.reduce((sum,item) => sum + products.find(product => product.id === item.id).price * item.quantity,0);
  const rows = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return `<div class="cart-item"><img src="${product.image}" alt=""><div><h3>${product.name}</h3><p>${formatPrice(product.price)} each</p><div class="quantity-control"><button type="button" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button></div></div><div class="cart-item-end"><strong>${formatPrice(product.price * item.quantity)}</strong><button class="remove-item" type="button" data-action="remove" data-id="${product.id}">Remove</button></div></div>`;
  }).join("");
  openModal(`<p class="eyebrow">LOOKING GOOD</p><h2 id="modalTitle">Your cart <span class="cart-count">${cart.reduce((sum,item)=>sum+item.quantity,0)}</span></h2><div class="modal-cart-items">${rows}</div><div class="cart-total"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div><p class="modal-subtitle" style="margin:8px 0 16px">Shipping calculated at checkout.</p><button class="button button-dark" style="width:100%" type="button" data-action="checkout">Head to checkout <span>↗</span></button>`);
}
function renderCheckout() {
  if (!cart.length) { renderCart(); return; }
  const subtotal = cart.reduce((sum,item) => sum + products.find(product => product.id === item.id).price * item.quantity,0);
  const summary = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return `<div class="checkout-summary-row"><span>${product.name} × ${item.quantity}</span><span>${formatPrice(product.price * item.quantity)}</span></div>`;
  }).join("");
  openModal(`<p class="eyebrow">ALMOST YOURS</p><h2 id="modalTitle">Checkout</h2><p class="modal-subtitle">A few details and these lovely finds are on their way.</p><div class="checkout-summary">${summary}<div class="checkout-summary-row total"><span>Total</span><span>${formatPrice(subtotal)}</span></div></div><form class="form-stack" id="checkoutForm"><label for="customerName">Full name</label><input id="customerName" name="name" type="text" required minlength="2" autocomplete="name" placeholder="Your full name"><label for="shippingAddress">Delivery address</label><textarea id="shippingAddress" name="address" rows="2" required minlength="8" autocomplete="street-address" placeholder="Street, city, postal code"></textarea><label for="phoneNumber">Phone number</label><input id="phoneNumber" name="phone" type="tel" required pattern="[0-9]{7,15}" inputmode="numeric" autocomplete="tel" placeholder="5551234567"><label for="paymentMethod">Payment method</label><select id="paymentMethod" name="payment" required><option value="">Choose a payment method</option><option>Cash on delivery</option><option>Credit / debit card (demo)</option><option>UPI / online payment (demo)</option></select><button class="button button-dark" type="submit">Place your order <span>↗</span></button></form>`);
}
function renderAccount(mode = "login") {
  let user = null;
  try { user = JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch (error) { console.warn("Could not read saved account:", error); }
  if (user && mode === "login") {
    openModal(`<p class="eyebrow">YOUR SMARTCART ACCOUNT</p><h2 id="modalTitle">Welcome, ${escapeHtml(user.name.split(" ")[0])}!</h2><p class="modal-subtitle">${escapeHtml(user.email)}</p><p class="modal-subtitle">Your account is saved on this device for this demo.</p><button class="button button-dark" style="width:100%" type="button" data-action="logout">Sign out</button>`);
    return;
  }
  const register = mode === "register";
  openModal(`<p class="eyebrow">${register ? "A GOOD PLACE TO START" : "GOOD TO SEE YOU"}</p><h2 id="modalTitle">${register ? "Create your account" : "Welcome back"}</h2><p class="modal-subtitle">${register ? "Save your details and make your next visit a little easier." : "Sign in to your SmartCart account."}</p><form class="form-stack" id="accountForm" data-mode="${register ? "register" : "login"}">${register ? '<label for="accountName">Full name</label><input id="accountName" name="name" type="text" required minlength="2" autocomplete="name" placeholder="Your name">' : ""}<label for="accountEmail">Email address</label><input id="accountEmail" name="email" type="email" required autocomplete="email" placeholder="you@example.com"><label for="accountPassword">Password</label><input id="accountPassword" name="password" type="password" required minlength="6" autocomplete="${register ? "new-password" : "current-password"}" placeholder="At least 6 characters"><button class="button button-dark" type="submit">${register ? "Create account" : "Sign in"} <span>↗</span></button></form><p class="form-switch">${register ? "Already have an account?" : "New to SmartCart?"} <button type="button" data-action="${register ? "show-login" : "show-register"}">${register ? "Sign in" : "Create one"}</button></p>`);
}
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}

categoryGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.getElementById("categoryFilter").value = activeCategory;
  document.querySelectorAll(".category-card").forEach(card => card.classList.toggle("active", card === button));
  renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
});
productGrid.addEventListener("click", event => {
  const favorite = event.target.closest(".favorite-button");
  if (favorite) {
    const isLiked = favorite.classList.toggle("liked");
    favorite.setAttribute("aria-pressed", String(isLiked));
    favorite.textContent = isLiked ? "♥" : "♡";
    showToast(isLiked ? "Saved to your favorites" : "Removed from your favorites");
    return;
  }
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const id = Number(button.dataset.id);
  addToCart(id);
  if (button.classList.contains("buy-button")) renderCheckout();
  else showToast(`${products.find(product => product.id === id).name} added to your cart`);
});
document.getElementById("searchInput").addEventListener("input", renderProducts);
document.getElementById("categoryFilter").addEventListener("change", event => {
  activeCategory = event.target.value;
  document.querySelectorAll(".category-card").forEach(card => card.classList.toggle("active", card.dataset.category === activeCategory));
  renderProducts();
});
document.getElementById("sortFilter").addEventListener("change", renderProducts);
document.getElementById("clearFilters").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("categoryFilter").value = "all";
  document.getElementById("sortFilter").value = "featured";
  activeCategory = "all";
  document.querySelectorAll(".category-card").forEach(card => card.classList.remove("active"));
  renderProducts();
});
document.getElementById("cartButton").addEventListener("click", renderCart);
document.getElementById("accountButton").addEventListener("click", () => renderAccount());
document.getElementById("modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => { if (event.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !modalBackdrop.hidden) closeModal(); });
modalContent.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  if (action === "continue-shopping") closeModal();
  if (action === "show-register") renderAccount("register");
  if (action === "show-login") renderAccount("login");
  if (action === "logout") { localStorage.removeItem(USER_KEY); closeModal(); showToast("You’ve signed out"); }
  if (action === "checkout") renderCheckout();
  if (action === "increase") { addToCart(id); renderCart(); }
  if (action === "decrease") {
    const item = cart.find(entry => entry.id === id);
    if (item) item.quantity -= 1;
    cart = cart.filter(entry => entry.quantity > 0);
    saveCart(); renderCart();
  }
  if (action === "remove") { cart = cart.filter(item => item.id !== id); saveCart(); renderCart(); }
});
modalContent.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  if (!form.reportValidity()) return;
  if (form.id === "accountForm") {
    const formData = new FormData(form);
    const mode = form.dataset.mode;
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));
    let user;
    try { user = JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch (error) { user = null; }
    if (mode === "login" && (!user || user.email !== email || user.password !== password)) {
      showToast("Email or password doesn’t match this device’s saved account");
      return;
    }
    if (mode === "register") {
      user = {name:String(formData.get("name")).trim(),email,password};
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      showToast("Your account is ready");
    } else showToast("You’re signed in");
    closeModal();
    document.getElementById("accountButton").setAttribute("aria-label", `Account: ${user.name}`);
  }
  if (form.id === "checkoutForm") {
    const formData = new FormData(form);
    const orderNumber = `SC-${Date.now().toString().slice(-7)}`;
    const order = {number:orderNumber,name:String(formData.get("name")).trim(),address:String(formData.get("address")).trim(),phone:String(formData.get("phone")).trim(),payment:String(formData.get("payment")),items:cart.map(item=>({...item})),createdAt:new Date().toISOString()};
    localStorage.setItem("smartcart_last_order", JSON.stringify(order));
    cart = [];
    saveCart();
    openModal(`<div class="confirmation"><div class="confirmation-icon">✓</div><p class="eyebrow">ORDER CONFIRMED</p><h2 id="modalTitle">Something lovely is on its way.</h2><p>Thanks, ${escapeHtml(order.name.split(" ")[0])}! Your demo order <strong>${orderNumber}</strong> has been placed.<br>Payment: ${escapeHtml(order.payment)}.</p><button class="button button-dark" type="button" data-action="continue-shopping">Keep exploring <span>↗</span></button></div>`);
  }
});
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  event.currentTarget.reset();
  showToast("Thanks for your note! We’ll be in touch soon.");
});
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  event.currentTarget.reset();
  showToast("You’re on the list. Keep an eye on your inbox!");
});
document.getElementById("menuToggle").addEventListener("click", event => {
  const nav = document.getElementById("navLinks");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
  event.currentTarget.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});
document.getElementById("navLinks").addEventListener("click", event => {
  if (event.target.closest("a")) {
    document.getElementById("navLinks").classList.remove("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  }
});
document.getElementById("currentYear").textContent = new Date().getFullYear();
renderCategories();
renderProducts();
updateCartCount();
