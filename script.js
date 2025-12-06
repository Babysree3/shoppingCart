let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("addBtn").addEventListener("click", addItem);
document.getElementById("darkToggle").addEventListener("click", toggleDarkMode);

function addItem() {
  const name = document.getElementById("itemName").value.trim();
  const price = parseFloat(document.getElementById("itemPrice").value.trim());
  const image = document.getElementById("itemImage").value.trim();

  if (!name || isNaN(price) || !image) {
    alert("Fill all fields correctly");
    return;
  }

  const existing = cart.find(i => i.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1, image });
  }

  saveCart();
  renderCart();

  document.getElementById("itemName").value = "";
  document.getElementById("itemPrice").value = "";
  document.getElementById("itemImage").value = "";
}

function renderCart() {
  const cartBody = document.getElementById("cartBody");
  cartBody.innerHTML = "";

  cart.forEach((item, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td><img src="${item.image}" /></td>
      <td>${item.name}</td>
      <td>₹${item.price.toFixed(2)}</td>
      <td>
        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
        ${item.qty}
        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
      </td>
      <td>₹${(item.price * item.qty).toFixed(2)}</td>
      <td>
        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      </td>
    `;

    cartBody.appendChild(row);
  });

  updateTotal();
}

function changeQty(index, value) {
  cart[index].qty += value;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function updateTotal() {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById("totalPrice").textContent = total.toFixed(2);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

// Load dark mode state
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

// Initial render
renderCart();
