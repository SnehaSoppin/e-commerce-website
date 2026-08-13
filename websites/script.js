
const products = [
  {
    id: 1,
    name: "Women Floral Dress",
    price: 1499,
    category: "Women",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Women Stylish Handbag",
    price: 999,
    category: "Women",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Men Denim Jacket",
    price: 1899,
    category: "Men",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Men Cotton T-Shirt",
    price: 699,
    category: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Kids Party Wear",
    price: 1199,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Kids Casual Set",
    price: 899,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
  }
];

let cart = [];
let currentCategory = "All";

function displayProducts(items) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  if (items.length === 0) {
    productList.innerHTML = "<p style='text-align:center; width:100%;'>No products found.</p>";
    return;
  }

  items.forEach(product => {
    productList.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}">
        <div class="card-content">
          <h3>${product.name}</h3>
          <p class="price">₹${product.price}</p>
          <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

function filterProducts(category) {
  currentCategory = category;
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  let filtered = category === "All"
    ? products
    : products.filter(product => product.category === category);

  filtered = filtered.filter(product =>
    product.name.toLowerCase().includes(searchText)
  );

  displayProducts(filtered);
}

function searchProducts() {
  filterProducts(currentCategory);
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const totalAmount = document.getElementById("totalAmount");
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    totalAmount.innerText = "Total: ₹0";
    return;
  }

  cart.forEach(item => {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong><br>
          ₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}
        </div>

        <div class="cart-controls">
          <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    `;
  });

  totalAmount.innerText = `Total: ₹${total}`;
}

function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function placeOrder() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const message = document.getElementById("orderMessage");

  if (!name || !email || !phone || !address) {
    message.style.color = "red";
    message.innerText = "Please fill all customer details.";
    return;
  }

  if (cart.length === 0) {
    message.style.color = "red";
    message.innerText = "Your cart is empty. Add products before placing order.";
    return;
  }

  message.style.color = "green";
  message.innerText = `Order placed successfully! Thank you, ${name}.`;

  cart = [];
  updateCart();

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("address").value = "";
}

displayProducts(products);
updateCart();