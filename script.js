const products = [
  { id: 1, name: "Phone", price: 10000, rating: 4.5, img: "images/phone.jpg" },
  { id: 2, name: "Laptop", price: 50000, rating: 4.2, img: "images/laptop.jpg" },
  { id: 3, name: "Headphones", price: 2000, rating: 4.7, img: "images/headphones.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const searchInput = document.getElementById("search");
const userName = document.getElementById("user-name");

// Show products
function displayProducts(data) {
  productList.innerHTML = "";

  data.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${product.img}">
      <h3>${product.name}</h3>
      <p>⭐ ${product.rating}</p>
      <p><b>₹${product.price}</b> <span style="color:green;">20% OFF</span></p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  product.qty = 1;
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

// Update cart
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <br>
      Qty:
      <button onclick="changeQty(${index}, -1)">-</button>
      ${item.qty}
      <button onclick="changeQty(${index}, 1)">+</button>
      <button onclick="removeItem(${index})">❌</button>
    `;

    cartItems.appendChild(li);
    total += item.price * item.qty;
  });

  totalDisplay.textContent = total;
}

// Change quantity
function changeQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

// Search
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
});

// Login
function login() {
  const name = prompt("Enter your name:");
  if (name) {
    localStorage.setItem("user", name);
    showUser();
  }
}

function logout() {
  localStorage.removeItem("user");
  showUser();
}

function showUser() {
  const user = localStorage.getItem("user");
  userName.textContent = user ? `Hi, ${user}` : "";
}

// Checkout
function goToCheckout() {
  window.location.href = "checkout.html";
}

// Load
displayProducts(products);
updateCart();
showUser();