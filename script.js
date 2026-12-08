// PUREAURA BEAUTY SHOPPING CART

let cart = JSON.parse(
    localStorage.getItem("pureAuraCart") || "[]"
);

// Add products to cart
function addToCart(productName, price) {

    let existingProduct = cart.find(
        item => item.name === productName
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }

    saveCart();

    alert(productName + " added to cart!");
}

// Save cart in browser storage
function saveCart() {

    localStorage.setItem(
        "pureAuraCart",
        JSON.stringify(cart)
    );

    renderCart();
}

// Display cart products
function renderCart() {

    let cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your cart is currently empty.</p>";
    }

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: KSh ${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: KSh ${subtotal}</p>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <button class="remove-button"
                    onclick="removeProduct(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("cart-total").innerText =
        "Total: KSh " + total;

    document.getElementById("cart-count").innerText =
        count;
}

// Change product quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}

// Remove product
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();
}

// Open shopping cart
function showCart() {

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// WhatsApp checkout

function checkoutWhatsApp() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Enter your WhatsApp business number
    const phoneNumber = "254710156610";

    if (phoneNumber.includes("X")) {
        alert("Please configure your WhatsApp number first.");
        return;
    }

    let message = "Hello PureAura Beauty! I would like to order:\n\n";

    let total = 0;

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;

        message += item.name +
            " x " + item.quantity +
            " = KSh " + subtotal + "\n";

        total += subtotal;
    });

    message += "\nTotal: KSh " + total;
    message += "\nPlease confirm availability and delivery details.";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.location.href = whatsappURL;
}


// Load saved cart when page opens
renderCart();
