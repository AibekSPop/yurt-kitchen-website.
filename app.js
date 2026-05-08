// Menu Data
const menuItems = [
  { id: 1, name: "Lamb Plov", desc: "Slow-cooked rice with tender lamb, carrots & spices", price: 14.99, emoji: "🍚" },
  { id: 2, name: "Chicken Shawarma", desc: "Marinated chicken wrap with garlic sauce & veggies", price: 11.99, emoji: "🌯" },
  { id: 3, name: "Beef Manti", desc: "Steamed dumplings filled with spiced beef & onion", price: 12.99, emoji: "🥟" },
  { id: 4, name: "Samsa", desc: "Baked pastry filled with lamb & onion", price: 8.99, emoji: "🥐" },
  { id: 5, name: "Lagman Noodles", desc: "Hand-pulled noodles in rich vegetable & meat broth", price: 13.99, emoji: "🍜" },
  { id: 6, name: "Fresh Salad", desc: "Seasonal vegetables with house dressing", price: 6.99, emoji: "🥗" },
  { id: 7, name: "Shashlik (Kebab)", desc: "Grilled skewers of marinated beef or chicken", price: 15.99, emoji: "🍢" },
  { id: 8, name: "Ayran Drink", desc: "Traditional cold yogurt drink, refreshing & light", price: 3.99, emoji: "🥛" },
];

// Order state
let order = [];

// Render Menu
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = menuItems.map(item => `
    <div class="menu-card">
      <div class="menu-card-img">${item.emoji}</div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="price">$${item.price.toFixed(2)}</span>
          <button class="add-btn" onclick="addToOrder(${item.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join("");
}

// Add item to order
function addToOrder(id) {
  const item = menuItems.find(m => m.id === id);
  const existing = order.find(o => o.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    order.push({ ...item, qty: 1 });
  }
  renderOrder();
  showToast(`${item.emoji} ${item.name} added!`);
}

// Remove item
function removeFromOrder(id) {
  order = order.filter(o => o.id !== id);
  renderOrder();
}

// Render order list
function renderOrder() {
  const list = document.getElementById("orderList");
  const total = document.getElementById("totalPrice");

  if (order.length === 0) {
    list.innerHTML = `<p class="empty-msg">No items added yet.</p>`;
    total.textContent = "$0.00";
    return;
  }

  list.innerHTML = order.map(item => `
    <div class="order-item">
      <div>
        <strong>${item.emoji} ${item.name}</strong>
        <span> x${item.qty}</span>
      </div>
      <div>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
        <button class="remove-btn" onclick="removeFromOrder(${item.id})">✕</button>
      </div>
    </div>
  `).join("");

  const totalAmt = order.reduce((sum, item) => sum + item.price * item.qty, 0);
  total.textContent = `$${totalAmt.toFixed(2)}`;
}

// Place order
function placeOrder() {
  if (order.length === 0) {
    showToast("⚠️ Please add items first!");
    return;
  }
  showToast("✅ Order placed! Thank you!");
  order = [];
  renderOrder();
}

// Clear order
function clearOrder() {
  order = [];
  renderOrder();
}

// Toast notification
function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// Init
renderMenu();
