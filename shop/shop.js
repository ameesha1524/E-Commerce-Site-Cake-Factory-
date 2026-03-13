document.addEventListener("DOMContentLoaded", function () {
       document.querySelector(".more-btn").addEventListener("click", function () {
           alert("Loading more products...");
       });
   
       
   });

   
   document.addEventListener("DOMContentLoaded", () => {
       let cartCount = 0; 
   
       // Select the cart icon and create a badge for notifications
       const cartIcon = document.querySelector(".cart a");
       const cartBadge = document.createElement("span");
       cartBadge.classList.add("cart-badge");
       cartBadge.textContent = cartCount;
       cartBadge.style.display = "none"; // Initially hidden
       cartIcon.appendChild(cartBadge);
   
       // Select all 'view' buttons
       const viewButtons = document.querySelectorAll(".view-btn");
   
       // Add event listeners to all buttons
       viewButtons.forEach(button => {
           button.addEventListener("click", () => {
               addToCart();
           });
       });
   
       // Function to update the cart counter
       function addToCart() {
           cartCount++;
           cartBadge.textContent = cartCount;
           cartBadge.style.display = "inline-block"; // Show the counter when an item is added
       }
   });

   const productCards = document.querySelectorAll(".product-card1, .product-card2");

    
   