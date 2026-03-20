let products = ["Shoes", "Watch", "Bag", "Phone"];

let productDiv = document.getElementById("products");
let cart = document.getElementById("cart");

// Load products
products.forEach(product => {
  let btn = document.createElement("button");
  btn.innerText = "Add " + product;

  btn.onclick = () => addToCart(product);

  productDiv.appendChild(btn);
});

// Add to cart
function addToCart(item) {

  // Prevent duplicates
  let existingItems = document.querySelectorAll("#cart li");
  for (let i of existingItems) {
    if (i.innerText === item) {
      alert("Item already in cart!");
      return;
    }
  }

  let li = document.createElement("li");
  li.innerText = item;

  // Remove item on click
  li.onclick = () => {
    li.remove();
    updateCount();
  };

  cart.appendChild(li);
  updateCount();
}

// Update cart count
function updateCount() {
  let count = document.querySelectorAll("#cart li").length;
  document.getElementById("count").innerText = count;
}

// Clear cart
function clearCart() {
  cart.innerHTML = "";
  updateCount();
}