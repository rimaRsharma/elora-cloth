
let cart = [];

const buttons = document.querySelectorAll(".add-btn");

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    let name = button.dataset.name;
    let price = Number(button.dataset.price);

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();
  });
});

function updateCart() {
  let cartItems = document.getElementById("cart-items");
  let total = 0;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.textContent = "Your cart is empty.";
  }

  cart.forEach(function(item, index) {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div>
        ${item.name} - ₹${item.price}
        <button onclick="changeQuantity(${index}, -1)">−</button>
        ${item.quantity}
        <button onclick="changeQuantity(${index}, 1)">+</button>
        <button class="remove-btn" onclick="removeItem(${index})">
          Remove
        </button>
      </div>
    `;
  });

  document.getElementById("total").textContent = total;
}

function changeQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}
document.getElementById("whatsapp-btn").addEventListener("click", function() {

  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  let message = "Hello! I want to order:\n\n";

  cart.forEach(function(item) {
    message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  message += `\nTotal: ₹${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}`;

  let phone = "91XXXXXXXXXX";

  let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
});






 
 
 
