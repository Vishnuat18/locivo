// LOCIVO Customer Module

let activeShop = null;

// Cart Management
function getCart() {
    return JSON.parse(localStorage.getItem("locivo_cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("locivo_cart", JSON.stringify(cart));
}

function addToCart(productId) {
    const products = LocivoDb.get("products");
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    
    // Check if adding from different shop
    if (cart.length > 0 && cart[0].shopId !== product.shopId) {
        if (!confirm("Your cart contains items from another shop. Clear cart and add this item?")) {
            return;
        }
        cart = [];
    }

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            shopId: product.shopId,
            quantity: 1,
            image: product.image
        });
    }

    saveCart(cart);
    showNotification("Product added to cart", "success");
    updateCartBadge();
}

function updateCartBadge() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById("cart-count-badge");
    if (badge) {
        badge.innerText = count;
        badge.style.display = count > 0 ? "inline-block" : "none";
    }
}

// Render logic
function renderShops(filterCategory = "", searchQuery = "") {
    const shopsContainer = document.getElementById("shops-list");
    if (!shopsContainer) return;

    const shops = LocivoDb.get("shops").filter(s => s.verified);
    let filteredShops = shops;

    if (filterCategory && filterCategory !== "All") {
        filteredShops = filteredShops.filter(s => s.category.toLowerCase() === filterCategory.toLowerCase());
    }

    if (searchQuery) {
        filteredShops = filteredShops.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.category.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (filteredShops.length === 0) {
        shopsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); margin: 3rem 0;">No shops found matching filters.</p>`;
        return;
    }

    shopsContainer.innerHTML = filteredShops.map(shop => `
        <div class="shop-card glass-card" onclick="goToShop('${shop.id}')" style="cursor:pointer;">
            <div class="card-img-container">
                <img src="${shop.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop'}" alt="${shop.name}" class="card-img">
                <span class="card-badge badge ${shop.status === 'Open' ? 'badge-success' : 'badge-danger'}">${shop.status}</span>
            </div>
            <div class="card-info">
                <h3 class="card-title">${shop.name}</h3>
                <p class="card-subtitle">📍 ${shop.address}</p>
                <div class="card-footer">
                    <span style="font-weight:600; font-size:0.9rem;">⭐ ${shop.rating.toFixed(1)}</span>
                    <span style="color:var(--text-muted); font-size:0.9rem;">🚗 ${shop.distance.toFixed(1)} km</span>
                </div>
            </div>
        </div>
    `).join("");
}

function goToShop(shopId) {
    localStorage.setItem("locivo_selected_shop_id", shopId);
    window.location.href = "shop-details.html";
}

function loadShopDetails() {
    const shopId = localStorage.getItem("locivo_selected_shop_id");
    if (!shopId) {
        window.location.href = "home.html";
        return;
    }

    const shops = LocivoDb.get("shops");
    const shop = shops.find(s => s.id === shopId);
    if (!shop) return;

    document.getElementById("shop-header-info").innerHTML = `
        <h1 style="font-size:2.25rem; font-weight:800; margin-bottom:0.5rem;">${shop.name}</h1>
        <p style="color:var(--text-secondary); margin-bottom:0.75rem;">🏪 ${shop.category} &bull; 📍 ${shop.address}</p>
        <div style="display:flex; gap:1.5rem; font-size:0.95rem; font-weight:500;">
            <span>⭐ ${shop.rating.toFixed(1)} Rating</span>
            <span>🚗 ${shop.distance} km away</span>
            <span class="badge ${shop.status === 'Open' ? 'badge-success' : 'badge-danger'}">${shop.status}</span>
        </div>
    `;

    const products = LocivoDb.get("products").filter(p => p.shopId === shopId);
    const prodContainer = document.getElementById("products-list");
    if (!prodContainer) return;

    if (products.length === 0) {
        prodContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); margin: 3rem 0;">No products listed by this shop yet.</p>`;
        return;
    }

    prodContainer.innerHTML = products.map(prod => `
        <div class="product-card glass-card">
            <div class="card-img-container">
                <img src="${prod.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop'}" alt="${prod.name}" class="card-img">
            </div>
            <div class="card-info">
                <h3 class="card-title">${prod.name}</h3>
                <p class="card-subtitle" style="font-size:0.85rem; height:40px; overflow:hidden;">${prod.description}</p>
                <div style="font-size:1.15rem; font-weight:800; color:var(--primary); margin:0.5rem 0;">₹${prod.price}</div>
                <div class="card-footer" style="padding-top:0.75rem;">
                    <span style="font-size:0.85rem; color:${prod.stock > 0 ? 'var(--success)' : 'var(--danger)'}; font-weight:600;">
                        ${prod.stock > 0 ? `In Stock (${prod.stock})` : 'Out of Stock'}
                    </span>
                    <button class="btn btn-primary" onclick="addToCart('${prod.id}')" ${prod.stock <= 0 ? 'disabled' : ''} style="padding:0.5rem 1rem; font-size:0.85rem;">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function loadCartPage() {
    const cart = getCart();
    const cartContainer = document.getElementById("cart-content");
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="glass-panel" style="padding:4rem; text-align:center;">
                <span style="font-size:3rem;">🛒</span>
                <h2 style="margin:1rem 0;">Your cart is empty</h2>
                <p style="color:var(--text-secondary); margin-bottom:2rem;">Explore nearby shops and add products to your cart.</p>
                <a href="home.html" class="btn btn-primary" style="text-decoration:none;">Go to Home</a>
            </div>
        `;
        return;
    }

    const shopId = cart[0].shopId;
    const shops = LocivoDb.get("shops");
    const shop = shops.find(s => s.id === shopId);
    const distance = shop ? shop.distance : 1;
    const deliveryCharge = getDeliveryCharge(distance);

    let subtotal = 0;
    let itemsHtml = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <tr>
                <td style="display:flex; align-items:center; gap:1rem;">
                    <img src="${item.image}" style="width:60px; height:60px; object-fit:cover; border-radius:var(--radius-sm);" alt="${item.name}">
                    <div>
                        <h4 style="font-weight:600;">${item.name}</h4>
                    </div>
                </td>
                <td>₹${item.price}</td>
                <td>
                    <div class="cart-qty">
                        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
                        <span style="font-weight:600; min-width:20px; text-align:center;">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
                    </div>
                </td>
                <td style="font-weight:700;">₹${itemTotal}</td>
                <td>
                    <button class="btn btn-secondary" onclick="removeFromCart('${item.id}')" style="padding:0.25rem 0.5rem; color:var(--danger); border-color:var(--danger-light); font-size:0.85rem;">Remove</button>
                </td>
            </tr>
        `;
    }).join("");

    const grandTotal = subtotal + deliveryCharge;

    cartContainer.innerHTML = `
        <div style="display:grid; grid-template-columns: 2fr 1fr; gap:2rem;">
            <div class="glass-panel" style="padding:2rem; overflow-x:auto;">
                <h3 style="margin-bottom:1.5rem; font-weight:700;">Items in Cart</h3>
                <table class="cart-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Total</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHtml}
                    </tbody>
                </table>
            </div>
            
            <div class="glass-panel" style="padding:2rem; height:fit-content; display:flex; flex-direction:column; gap:1.5rem;">
                <h3 style="font-weight:700; border-bottom:1px solid var(--border-color); padding-bottom:1rem;">Order Summary</h3>
                <div style="display:flex; justify-content:space-between; font-size:0.95rem;">
                    <span style="color:var(--text-secondary);">Subtotal</span>
                    <span style="font-weight:600;">₹${subtotal}</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:0.95rem;">
                    <span style="color:var(--text-secondary);">Delivery Partner Fee (${distance} km)</span>
                    <span style="font-weight:600;">₹${deliveryCharge}</span>
                </div>
                <hr style="border:none; border-top:1px solid var(--border-color);">
                <div style="display:flex; justify-content:space-between; font-size:1.2rem; font-weight:800;">
                    <span>Grand Total</span>
                    <span style="color:var(--primary);">₹${grandTotal}</span>
                </div>
                <button class="btn btn-primary" onclick="proceedToCheckout()" style="width:100%; margin-top:1rem;">Proceed to Checkout</button>
            </div>
        </div>
    `;
}

function changeQty(productId, delta) {
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    saveCart(cart);
    loadCartPage();
    updateCartBadge();
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== productId);
    saveCart(cart);
    loadCartPage();
    updateCartBadge();
}

function proceedToCheckout() {
    window.location.href = "checkout.html";
}

function loadCheckoutPage() {
    const cart = getCart();
    if (cart.length === 0) {
        window.location.href = "home.html";
        return;
    }

    const user = getLoggedInUser();
    if (user && user.address) {
        document.getElementById("checkout-address").value = user.address;
    }

    const shopId = cart[0].shopId;
    const shop = LocivoDb.get("shops").find(s => s.id === shopId);
    const distance = shop ? shop.distance : 1;
    const deliveryCharge = getDeliveryCharge(distance);

    let subtotal = 0;
    cart.forEach(item => subtotal += item.price * item.quantity);
    const grandTotal = subtotal + deliveryCharge;

    document.getElementById("checkout-summary").innerHTML = `
        <div style="display:flex; flex-direction:column; gap:1rem;">
            ${cart.map(item => `
                <div style="display:flex; justify-content:space-between; font-size:0.9rem;">
                    <span>${item.name} (x${item.quantity})</span>
                    <span>₹${item.price * item.quantity}</span>
                </div>
            `).join("")}
            <hr style="border:none; border-top:1px solid var(--border-color);">
            <div style="display:flex; justify-content:space-between; font-size:0.9rem; color:var(--text-secondary);">
                <span>Subtotal</span>
                <span>₹${subtotal}</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.9rem; color:var(--text-secondary);">
                <span>Delivery Charge (${distance} km)</span>
                <span>₹${deliveryCharge}</span>
            </div>
            <hr style="border:none; border-top:1px solid var(--border-color);">
            <div style="display:flex; justify-content:space-between; font-size:1.15rem; font-weight:800;">
                <span>Total Amount</span>
                <span style="color:var(--primary);">₹${grandTotal}</span>
            </div>
        </div>
    `;
}

function placeOrder(event) {
    event.preventDefault();
    const cart = getCart();
    if (cart.length === 0) return;

    const user = getLoggedInUser();
    if (!user) {
        alert("Please login to place an order");
        window.location.href = "login.html";
        return;
    }

    const address = document.getElementById("checkout-address").value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    const shopId = cart[0].shopId;
    const shop = LocivoDb.get("shops").find(s => s.id === shopId);
    const distance = shop ? shop.distance : 1;
    const deliveryCharge = getDeliveryCharge(distance);
    let subtotal = 0;
    cart.forEach(item => subtotal += item.price * item.quantity);

    const orders = LocivoDb.get("orders");
    const newOrder = {
        id: "order_" + Date.now(),
        customerId: user.id,
        customerName: user.name,
        customerAddress: address,
        shopId: shopId,
        shopName: shop ? shop.name : "Local Shop",
        items: cart,
        subtotal: subtotal,
        deliveryCharge: deliveryCharge,
        total: subtotal + deliveryCharge,
        distance: distance,
        paymentMethod: paymentMethod,
        status: "Placed", // Placed, Accepted, Ready, OutForDelivery, Delivered, Rejected
        createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    LocivoDb.set("orders", orders);

    // Clear cart
    saveCart([]);
    updateCartBadge();

    // Redirect to tracking page
    localStorage.setItem("locivo_active_order_id", newOrder.id);
    window.location.href = "tracking.html";
}

function loadTrackingPage() {
    const orderId = localStorage.getItem("locivo_active_order_id");
    if (!orderId) {
        window.location.href = "home.html";
        return;
    }

    const orders = LocivoDb.get("orders");
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    // Render summary
    document.getElementById("tracking-order-id").innerText = order.id;
    document.getElementById("tracking-shop-name").innerText = order.shopName;
    document.getElementById("tracking-address").innerText = order.customerAddress;

    // Progress stepper update
    const statuses = ["Placed", "Accepted", "Ready", "OutForDelivery", "Delivered"];
    const currentIdx = statuses.indexOf(order.status);

    const stepElements = document.querySelectorAll(".step");
    stepElements.forEach((step, idx) => {
        step.className = "step";
        if (idx < currentIdx) {
            step.classList.add("completed");
        } else if (idx === currentIdx) {
            step.classList.add("active");
        }
    });

    const progressFill = document.querySelector(".stepper-progress");
    if (progressFill) {
        const percent = (currentIdx / (statuses.length - 1)) * 100;
        progressFill.style.width = `${percent}%`;
    }
}
