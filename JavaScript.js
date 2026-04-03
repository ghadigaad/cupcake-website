 // Swiper Initialization (Keep this as is)
        var TrandingSlider = new Swiper('.tranding-slider', {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            loop: true,
            slidesPerView: 'auto',
            coverflowEffect: {
                rotate: 0,
                stretch: -50, // Adjust for visual spacing
                depth: 150,    // Depth effect
                modifier: 2,   // Effect multiplier
                slideShadows: false // Disable slide shadows if desired
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
             breakpoints: { // Responsive adjustments for coverflow
                640: {
                    coverflowEffect: {
                        stretch: -30,
                        depth: 100,
                        modifier: 1.5
                    }
                },
                1024: {
                    coverflowEffect: {
                        stretch: -50,
                        depth: 200,
                        modifier: 2
                    }
                }
            }
        });

        // --- E-commerce Features ---

        // Sample Product Data (Replace with actual data)
        const products = [
            { id: 1, name: "Pink Dream", price: 3.50, description: "A dreamy vanilla cupcake with pink frosting and sprinkles.", image: "images/cup6.jpg" },
            { id: 2, name: "Blue Swirl", price: 3.75, description: "Cool blue buttercream swirl on a moist chocolate base.", image: "images/cup7.jpg" },
            { id: 3, name: "Purple Delight", price: 3.60, description: "Elegant lavender-infused cupcake with delicate frosting.", image: "images/cup8.jpg" },
            { id: 4, name: "Classic White", price: 3.25, description: "Timeless vanilla cupcake with smooth white frosting.", image: "images/cup9.jpg" },
            { id: 5, name: "Sunny Yellow", price: 3.50, description: "Bright lemon cupcake with cheerful yellow frosting.", image: "images/cup1.jpg" },
            { id: 6, name: "Chocolate Bliss", price: 4.00, description: "Rich dark chocolate cupcake with decadent fudge frosting.", image: "images/cup2.jpg" },
            { id: 7, name: "Strawberry Shortcake", price: 4.25, description: "Sweet strawberry cupcake with whipped cream frosting.", image: "images/cup3.jpg" }
        ];

        // Shopping Cart Array
        let cart = [];
        let currentPopupProductId = null; // To track which product is in the popup

        // DOM Elements
        const overlay = document.getElementById('overlay');
        // Product Popup Elements
        const productPopup = document.getElementById('product-popup');
        const popupImg = document.getElementById('popup-img');
        const popupName = document.getElementById('popup-name');
        const popupDesc = document.getElementById('popup-desc');
        const popupPrice = document.getElementById('popup-price');
        const popupAddBtn = document.getElementById('popup-add-btn');
        const popupCancelBtn = document.getElementById('popup-cancel-btn');

        // Cart Elements
        const cartIconContainer = document.getElementById('cart-icon-container');
        const cartCountSpan = document.getElementById('cart-count');
        const cartView = document.getElementById('cart-view');
        const cartItemsList = document.getElementById('cart-items-list');
        const cartCloseBtn = document.getElementById('cart-close-btn');
        const emptyCartMsg = cartView.querySelector('.empty-cart-msg'); // Get reference to the template
        const payButton = document.getElementById('pay-button'); // *** NEW: Pay button

        // Payment Popup Elements *** NEW ***
        const paymentPopup = document.getElementById('payment-popup');
        const paymentForm = document.getElementById('payment-form');
        const paymentCloseBtn = document.getElementById('payment-close-btn');
        // const paymentSubmitBtn = document.getElementById('payment-submit-btn'); // Submit handled by form event

        // Confirmation Popup Elements *** NEW ***
        const confirmationPopup = document.getElementById('confirmation-popup');
        const confirmationCloseBtn = document.getElementById('confirmation-close-btn');


        // --- Product Popup Logic ---

        function getProductById(id) {
            return products.find(product => product.id === parseInt(id));
        }

        function showProductPopup(productId) {
            const product = getProductById(productId);
            if (!product) return;

            currentPopupProductId = product.id;
            popupImg.src = product.image;
            popupImg.alt = product.name;
            popupName.textContent = product.name;
            popupDesc.textContent = product.description;
            popupPrice.textContent = `$${product.price.toFixed(2)}`;

            overlay.style.display = 'block';
            productPopup.style.display = 'block';
        }

        function hideProductPopup() {
            productPopup.style.display = 'none';
            currentPopupProductId = null;
             // Only hide overlay if no other popups are active
            if (cartView.style.transform !== 'translateX(0)' && paymentPopup.style.display !== 'block' && confirmationPopup.style.display !== 'block') {
                overlay.style.display = 'none';
            }
        }

        // --- Shopping Cart Logic ---

        function addToCart(productId) {
            const product = getProductById(productId);
            if (!product) return;
            cart.push(product);
            console.log("Cart updated:", cart);
            updateCartCount();
            updateCartView(); // Update the view if it's open
        }

        function addToCartAndClosePopup() {
             if (currentPopupProductId) {
                addToCart(currentPopupProductId);
                hideProductPopup(); // Use the specific hide function
            }
        }


        function updateCartCount() {
            cartCountSpan.textContent = cart.length;
        }

        function updateCartView() {
             // Clear current list items (keeping the empty message template)
             cartItemsList.innerHTML = '';
             cartItemsList.appendChild(emptyCartMsg); // Re-add empty message

            if (cart.length === 0) {
                 emptyCartMsg.style.display = 'block';
            } else {
                 emptyCartMsg.style.display = 'none'; // Hide empty message
                cart.forEach(item => {
                    const li = document.createElement('li');
                    li.innerHTML = `
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                    `;
                    // Insert the new item *before* the hidden empty message
                    cartItemsList.insertBefore(li, emptyCartMsg);
                });
				payButton.style.display = 'block'; // *** NEW: Show pay button if cart has items
            }
         }

		 
		 
        function showCartView() {
            updateCartView(); // Populate with current cart items
            overlay.style.display = 'block';
            // cartView.style.display = 'block'; // Not needed due to transform
            // Trigger reflow before adding class for transition
             requestAnimationFrame(() => { // More reliable than offsetWidth
                 cartView.classList.add('active'); // Add class to trigger slide-in animation
            });
        }

        function hideCartView() {
            cartView.classList.remove('active'); // Trigger slide-out animation
            // Only hide overlay if no other popups are active
             if (productPopup.style.display !== 'block' && paymentPopup.style.display !== 'block' && confirmationPopup.style.display !== 'block') {
                overlay.style.display = 'none';
            }
            // No need to set display: none if using transform for hiding
        }

        // --- Payment Popup Logic --- *** NEW ***

        function showPaymentPopup() {
            overlay.style.display = 'block';
            paymentPopup.style.display = 'block';
        }

        function hidePaymentPopup() {
            paymentPopup.style.display = 'none';
            paymentForm.reset(); // Clear the form fields
             // Only hide overlay if no other popups are active
            if (productPopup.style.display !== 'block' && cartView.style.transform !== 'translateX(0)' && confirmationPopup.style.display !== 'block') {
                overlay.style.display = 'none';
            }
        }

        // --- Confirmation Popup Logic --- *** NEW ***

        function showConfirmationPopup() {
            overlay.style.display = 'block';
            confirmationPopup.style.display = 'block';
        }

        function hideConfirmationPopup() {
             confirmationPopup.style.display = 'none';
              // Only hide overlay if no other popups are active
            if (productPopup.style.display !== 'block' && cartView.style.transform !== 'translateX(0)' && paymentPopup.style.display !== 'block') {
                overlay.style.display = 'none';
            }
        }


        // --- Event Listeners ---

        // Add click listener to all product images
        document.querySelectorAll('.tranding-slide-img').forEach(imgContainer => {
            imgContainer.addEventListener('click', () => {
                const productId = imgContainer.dataset.productId;
                showProductPopup(productId);
            });
        });

        // Product Popup buttons
        popupAddBtn.addEventListener('click', addToCartAndClosePopup);
        popupCancelBtn.addEventListener('click', hideProductPopup);

        // Cart Icon
        cartIconContainer.addEventListener('click', showCartView);

        // Cart View Close Button
        cartCloseBtn.addEventListener('click', hideCartView);

        // *** NEW: Pay Button in Cart ***
        payButton.addEventListener('click', () => {
            hideCartView();
            showPaymentPopup();
        });

         // *** NEW: Payment Form Submission ***
         paymentForm.addEventListener('submit', (event) => {
             event.preventDefault(); // Stop form from actually submitting
             console.log('Payment form submitted (simulation)');

             // --- SIMULATION ---
             // In a real app, you'd send data to a payment gateway here
             // and wait for a success response.

             // On simulated success:
             hidePaymentPopup();
             showConfirmationPopup();

             // Clear the cart
             cart = [];
             updateCartCount();
             updateCartView(); // Update cart display (will show empty)
             // --- END SIMULATION ---
         });

        // *** NEW: Payment Popup Close Button ***
        paymentCloseBtn.addEventListener('click', hidePaymentPopup);

        // *** NEW: Confirmation Popup Close Button ***
        confirmationCloseBtn.addEventListener('click', hideConfirmationPopup);


        // Overlay click to close ANY active popup/view
        overlay.addEventListener('click', () => {
            hideProductPopup();
            hideCartView();
            hidePaymentPopup(); // *** NEW ***
            hideConfirmationPopup(); // *** NEW ***
            // Note: The hide functions now correctly check if overlay should be hidden
        });

        // Initialize cart count and view state on page load
        updateCartCount();
        updateCartView(); // This will also hide the pay button initially