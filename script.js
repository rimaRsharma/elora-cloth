
let cart = [];

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        cart.push({
            name: name,
            price: price
        });

        updateCart();
    });

});

function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}
