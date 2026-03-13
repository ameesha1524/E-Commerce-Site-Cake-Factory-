document.addEventListener("DOMContentLoaded", () => {
    const cartItemsContainer = document.querySelector(".cart-items");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.querySelector(".cart-count");
    const emptyCartMessage = document.querySelector(".empty-cart-message");

    // Load cart from localStorage or use sample data
    let cart = JSON.parse(localStorage.getItem("cart")) || [
        { 
            id: 1, 
            name: "Strawberry Cake", 
            price: 500, 
            quantity: 1, 
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            description: "Delicious strawberry flavored cake with fresh cream"
        },
        { 
            id: 2, 
            name: "Chocolate Cake", 
            price: 600, 
            quantity: 1, 
            image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            description: "Rich chocolate cake with chocolate ganache"
        }
    ];

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                    <a href="../shop/shop.html" class="continue-shopping-btn">Continue Shopping</a>
                </div>
            `;
            cartSubtotal.textContent = "0.00";
            cartTotal.textContent = "0.00";
            return;
        }

        cartItemsContainer.innerHTML = "";
        let subtotal = 0;

        cart.forEach((item, index) => {
            subtotal += item.price * item.quantity;
            const itemElement = document.createElement("div");
            itemElement.classList.add("cart-item");
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <p class="item-price">₹${item.price.toFixed(2)}</p>
                </div>
                <div class="quantity">
                    <button class="decrease" data-index="${index}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase" data-index="${index}">+</button>
                </div>
                <button class="remove-btn" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        cartSubtotal.textContent = subtotal.toFixed(2);
        cartTotal.textContent = subtotal.toFixed(2);
    }

    // Event Delegation for Quantity Change & Remove
    cartItemsContainer.addEventListener("click", (e) => {
        const index = e.target.closest("button")?.dataset.index;
        if (!index) return;

        if (e.target.closest(".increase")) {
            cart[index].quantity++;
        } else if (e.target.closest(".decrease")) {
            if (cart[index].quantity > 1) cart[index].quantity--;
        } else if (e.target.closest(".remove-btn")) {
            cart.splice(index, 1);
        }
        
        saveCart();
        renderCart();
    });

    // Checkout Button
    document.getElementById("checkout-btn")?.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add items to proceed.");
            return;
        }
        alert("Proceeding to Checkout! Total: ₹" + cartTotal.textContent);
        // In a real app, you would redirect to checkout page
    });

    // Initialize
    saveCart();
    renderCart();
});