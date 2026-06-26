// LOCIVO Shop Owner Module

function getActiveShopId() {
    const user = getLoggedInUser();
    return user ? user.shopId : null;
}

function getShopDetails() {
    const shopId = getActiveShopId();
    const shops = LocivoDb.get("shops");
    return shops.find(s => s.id === shopId);
}

function renderShopDashboard() {
    const shop = getShopDetails();
    if (!shop) {
        showNotification("Shop information not verified or missing.", "warning");
        return;
    }

    // Load statistics
    const orders = LocivoDb.get("orders").filter(o => o.shopId === shop.id);
    const products = LocivoDb.get("products").filter(p => p.shopId === shop.id);

    const pendingOrders = orders.filter(o => o.status === "Placed" || o.status === "Accepted").length;
    const completedOrders = orders.filter(o => o.status === "Delivered");
    const totalRevenue = completedOrders.reduce((sum, o) => sum + o.subtotal, 0);

    document.getElementById("stat-pending").innerText = pendingOrders;
    document.getElementById("stat-total-orders").innerText = orders.length;
    document.getElementById("stat-revenue").innerText = `₹${totalRevenue}`;
    document.getElementById("stat-products").innerText = products.length;

    renderOrderLists(orders);
    renderProductsList(products);
    renderBusinessInfo(shop);
}

function renderOrderLists(orders) {
    const incomingContainer = document.getElementById("incoming-orders");
    const historyContainer = document.getElementById("order-history-list");
    if (!incomingContainer || !historyContainer) return;

    const incoming = orders.filter(o => o.status !== "Delivered" && o.status !== "Rejected");
    const history = orders.filter(o => o.status === "Delivered" || o.status === "Rejected");

    if (incoming.length === 0) {
        incomingContainer.innerHTML = `<p style="color:var(--text-muted); padding:1rem; text-align:center;">No active orders.</p>`;
    } else {
        incomingContainer.innerHTML = incoming.map(order => `
            <div class="order-card-shop glass-panel animate-fade">
                <div style="display:flex; justify-content:space-between; margin-bottom:1rem; align-items:center;">
                    <span style="font-weight:700; font-size:1.05rem;">Order ID: ${order.id}</span>
                    <span class="badge ${getStatusBadgeClass(order.status)}">${order.status}</span>
                </div>
                <div style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:0.75rem;">
                    <strong>Customer:</strong> ${order.customerName} <br>
                    <strong>Address:</strong> ${order.customerAddress}
                </div>
                <div style="border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color); padding:0.75rem 0; margin-bottom:1rem; font-size:0.9rem;">
                    ${order.items.map(i => `<div>&bull; ${i.name} (x${i.quantity})</div>`).join("")}
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <span style="font-size:0.95rem; font-weight:600;">Subtotal: ₹${order.subtotal}</span>
                </div>
                <div style="display:flex; gap:0.5rem; justify-content:flex-end;">
                    ${order.status === "Placed" ? `
                        <button class="btn btn-secondary" onclick="updateOrderStatus('${order.id}', 'Rejected')" style="color:var(--danger); border-color:var(--danger-light); padding:0.5rem 1rem; font-size:0.85rem;">Reject</button>
                        <button class="btn btn-primary" onclick="updateOrderStatus('${order.id}', 'Accepted')" style="padding:0.5rem 1rem; font-size:0.85rem;">Accept Order</button>
                    ` : order.status === "Accepted" ? `
                        <button class="btn btn-primary" onclick="updateOrderStatus('${order.id}', 'Ready')" style="padding:0.5rem 1rem; font-size:0.85rem; background:var(--success);">Mark Ready for Pickup</button>
                    ` : `
                        <span style="color:var(--text-muted); font-size:0.85rem; font-weight:500;">Waiting for delivery partner</span>
                    `}
                </div>
            </div>
        `).join("");
    }

    if (history.length === 0) {
        historyContainer.innerHTML = `<p style="color:var(--text-muted); padding:1rem; text-align:center;">No past orders.</p>`;
    } else {
        historyContainer.innerHTML = history.map(order => `
            <div style="padding:1rem; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;" class="animate-fade">
                <div>
                    <h5 style="font-weight:600; font-size:0.95rem;">${order.id} &bull; ${order.customerName}</h5>
                    <span style="font-size:0.8rem; color:var(--text-muted);">${new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div style="text-align:right;">
                    <div style="font-weight:700; color:var(--primary);">₹${order.subtotal}</div>
                    <span class="badge ${getStatusBadgeClass(order.status)}" style="font-size:0.75rem;">${order.status}</span>
                </div>
            </div>
        `).join("");
    }
}

function updateOrderStatus(orderId, newStatus) {
    const orders = LocivoDb.get("orders");
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        orders[index].status = newStatus;
        LocivoDb.set("orders", orders);
        renderShopDashboard();
        showNotification(`Order ${orderId} updated to ${newStatus}`, "success");
    }
}

function renderProductsList(products) {
    const list = document.getElementById("products-table-body");
    if (!list) return;

    if (products.length === 0) {
        list.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:2rem;">No products added yet.</td></tr>`;
        return;
    }

    list.innerHTML = products.map(prod => `
        <tr class="animate-fade">
            <td>
                <img src="${prod.image}" style="width:40px; height:40px; object-fit:cover; border-radius:var(--radius-sm);" alt="${prod.name}">
            </td>
            <td><strong>${prod.name}</strong></td>
            <td>₹${prod.price}</td>
            <td>
                <span class="badge ${prod.stock > 0 ? 'badge-success' : 'badge-danger'}">${prod.stock > 0 ? `In Stock (${prod.stock})` : 'Out of Stock'}</span>
            </td>
            <td>
                <button class="btn btn-secondary" onclick="editProductPrompt('${prod.id}')" style="padding:0.25rem 0.5rem; font-size:0.8rem;">Edit</button>
                <button class="btn btn-secondary" onclick="deleteProduct('${prod.id}')" style="padding:0.25rem 0.5rem; font-size:0.8rem; color:var(--danger); border-color:var(--danger-light);">Delete</button>
            </td>
        </tr>
    `).join("");
}

function addProduct(event) {
    event.preventDefault();
    const shopId = getActiveShopId();
    const name = document.getElementById("p-name").value;
    const price = parseFloat(document.getElementById("p-price").value);
    const desc = document.getElementById("p-desc").value;
    const stock = parseInt(document.getElementById("p-stock").value);
    const image = document.getElementById("p-image").value || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500";

    const products = LocivoDb.get("products");
    const newProd = {
        id: "prod_" + Date.now(),
        shopId: shopId,
        name,
        price,
        description: desc,
        stock,
        image
    };

    products.push(newProd);
    LocivoDb.set("products", products);
    showNotification("Product added successfully", "success");
    document.getElementById("product-form").reset();
    renderShopDashboard();
}

function editProductPrompt(prodId) {
    const products = LocivoDb.get("products");
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;

    const newPrice = prompt("Enter new price (₹):", prod.price);
    const newStock = prompt("Enter new stock level:", prod.stock);

    if (newPrice !== null && newStock !== null) {
        prod.price = parseFloat(newPrice) || prod.price;
        prod.stock = parseInt(newStock) || 0;
        LocivoDb.set("products", products);
        renderShopDashboard();
        showNotification("Product updated successfully", "success");
    }
}

function deleteProduct(prodId) {
    if (confirm("Are you sure you want to delete this product?")) {
        let products = LocivoDb.get("products");
        products = products.filter(p => p.id !== prodId);
        LocivoDb.set("products", products);
        renderShopDashboard();
        showNotification("Product deleted", "danger");
    }
}

function renderBusinessInfo(shop) {
    document.getElementById("biz-name").innerText = shop.name;
    document.getElementById("biz-owner").innerText = shop.ownerName;
    document.getElementById("biz-mobile").innerText = shop.mobile;
    document.getElementById("biz-email").innerText = shop.email;
    document.getElementById("biz-address").innerText = shop.address;
    document.getElementById("biz-category").innerText = shop.category;

    const statusToggle = document.getElementById("shop-status-toggle");
    if (statusToggle) {
        statusToggle.innerText = shop.status === "Open" ? "Close Shop" : "Open Shop";
        statusToggle.className = shop.status === "Open" ? "btn btn-secondary" : "btn btn-primary";
    }
}

function toggleShopStatus() {
    const shopId = getActiveShopId();
    const shops = LocivoDb.get("shops");
    const index = shops.findIndex(s => s.id === shopId);
    if (index !== -1) {
        shops[index].status = shops[index].status === "Open" ? "Closed" : "Open";
        LocivoDb.set("shops", shops);
        renderShopDashboard();
        showNotification(`Shop is now ${shops[index].status}`, "info");
    }
}

function getStatusBadgeClass(status) {
    switch(status) {
        case 'Placed': return 'badge-info';
        case 'Accepted': return 'badge-warning';
        case 'Ready': return 'badge-warning';
        case 'OutForDelivery': return 'badge-info';
        case 'Delivered': return 'badge-success';
        default: return 'badge-danger';
    }
}
