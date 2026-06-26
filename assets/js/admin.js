// LOCIVO Admin Panel Module

function renderAdminDashboard() {
    const shops = LocivoDb.get("shops");
    const agents = LocivoDb.get("agents");
    const orders = LocivoDb.get("orders");
    const users = LocivoDb.get("users");

    // Compute stats
    const totalUsersCount = users.filter(u => u.role === "customer").length;
    const totalShopsCount = shops.length;
    const totalOrdersCount = orders.length;
    
    // Revenue is the total checkout amount of all completed orders
    const completedOrders = orders.filter(o => o.status === "Delivered");
    const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);

    document.getElementById("admin-users").innerText = totalUsersCount;
    document.getElementById("admin-shops").innerText = totalShopsCount;
    document.getElementById("admin-orders").innerText = totalOrdersCount;
    document.getElementById("admin-revenue").innerText = `₹${totalRevenue}`;

    renderVerificationLists(shops, agents);
    renderManagementTables(users, shops, orders, agents);
}

function renderVerificationLists(shops, agents) {
    const shopQueue = document.getElementById("shop-verification-list");
    const agentQueue = document.getElementById("agent-verification-list");
    if (!shopQueue || !agentQueue) return;

    const pendingShops = shops.filter(s => !s.verified);
    const pendingAgents = agents.filter(a => !a.verified);

    if (pendingShops.length === 0) {
        shopQueue.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:2rem;">No pending shop approvals.</p>`;
    } else {
        shopQueue.innerHTML = pendingShops.map(shop => `
            <div class="verification-card glass-panel animate-fade">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong style="font-size:1.05rem;">${shop.name}</strong>
                    <span class="badge badge-warning">Pending Review</span>
                </div>
                <div style="font-size:0.9rem; color:var(--text-secondary);">
                    <strong>Owner:</strong> ${shop.ownerName} <br>
                    <strong>Category:</strong> ${shop.category} <br>
                    <strong>Address:</strong> ${shop.address} <br>
                    <strong>Contacts:</strong> ${shop.mobile} &bull; ${shop.email}
                </div>
                <div style="font-size:0.8rem; color:var(--text-muted); padding:0.5rem; border:1px dashed var(--border-color); border-radius:var(--radius-sm); text-align:center;">
                    📁 Aadhaar & License uploaded (Simulated)
                </div>
                <div style="display:flex; gap:0.5rem; justify-content:flex-end; margin-top:0.5rem;">
                    <button class="btn btn-secondary" onclick="verifyShop('${shop.id}', false)" style="color:var(--danger); border-color:var(--danger-light); padding:0.4rem 0.8rem; font-size:0.8rem;">Reject</button>
                    <button class="btn btn-primary" onclick="verifyShop('${shop.id}', true)" style="padding:0.4rem 0.8rem; font-size:0.8rem;">Approve Shop</button>
                </div>
            </div>
        `).join("");
    }

    if (pendingAgents.length === 0) {
        agentQueue.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:2rem;">No pending agent approvals.</p>`;
    } else {
        agentQueue.innerHTML = pendingAgents.map(agent => `
            <div class="verification-card glass-panel animate-fade">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong style="font-size:1.05rem;">${agent.name}</strong>
                    <span class="badge badge-warning">Pending Review</span>
                </div>
                <div style="font-size:0.9rem; color:var(--text-secondary);">
                    <strong>Vehicle:</strong> ${agent.vehicleInfo} <br>
                    <strong>Mobile:</strong> ${agent.mobile}
                </div>
                <div style="font-size:0.8rem; color:var(--text-muted); padding:0.5rem; border:1px dashed var(--border-color); border-radius:var(--radius-sm); text-align:center;">
                    📁 Driver License & Aadhaar uploaded (Simulated)
                </div>
                <div style="display:flex; gap:0.5rem; justify-content:flex-end; margin-top:0.5rem;">
                    <button class="btn btn-secondary" onclick="verifyAgent('${agent.id}', false)" style="color:var(--danger); border-color:var(--danger-light); padding:0.4rem 0.8rem; font-size:0.8rem;">Reject</button>
                    <button class="btn btn-primary" onclick="verifyAgent('${agent.id}', true)" style="padding:0.4rem 0.8rem; font-size:0.8rem;">Approve Partner</button>
                </div>
            </div>
        `).join("");
    }
}

function verifyShop(shopId, approve) {
    const shops = LocivoDb.get("shops");
    const index = shops.findIndex(s => s.id === shopId);
    if (index !== -1) {
        if (approve) {
            shops[index].verified = true;
            showNotification(`Shop ${shops[index].name} has been approved!`, "success");
        } else {
            // Delete if rejected for simplicity
            showNotification(`Shop ${shops[index].name} request rejected.`, "danger");
            shops.splice(index, 1);
        }
        LocivoDb.set("shops", shops);
        renderAdminDashboard();
    }
}

function verifyAgent(agentId, approve) {
    const agents = LocivoDb.get("agents");
    const index = agents.findIndex(a => a.id === agentId);
    if (index !== -1) {
        if (approve) {
            agents[index].verified = true;
            showNotification(`Agent ${agents[index].name} has been approved!`, "success");
        } else {
            showNotification(`Agent ${agents[index].name} request rejected.`, "danger");
            agents.splice(index, 1);
        }
        LocivoDb.set("agents", agents);
        renderAdminDashboard();
    }
}

function renderManagementTables(users, shops, orders, agents) {
    // 1. Users List
    const userBody = document.getElementById("m-users-body");
    if (userBody) {
        const customers = users.filter(u => u.role === "customer");
        userBody.innerHTML = customers.map(u => `
            <tr>
                <td><strong>${u.name}</strong></td>
                <td>${u.email}</td>
                <td>${u.address || 'N/A'}</td>
                <td><span class="badge badge-info">Customer</span></td>
            </tr>
        `).join("");
    }

    // 2. Shops List
    const shopBody = document.getElementById("m-shops-body");
    if (shopBody) {
        shopBody.innerHTML = shops.map(s => `
            <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.ownerName}</td>
                <td>${s.category}</td>
                <td>${s.status}</td>
                <td><span class="badge ${s.verified ? 'badge-success' : 'badge-danger'}">${s.verified ? 'Verified' : 'Unverified'}</span></td>
            </tr>
        `).join("");
    }

    // 3. Orders List
    const orderBody = document.getElementById("m-orders-body");
    if (orderBody) {
        orderBody.innerHTML = orders.map(o => `
            <tr>
                <td><strong>${o.id}</strong></td>
                <td>${o.shopName}</td>
                <td>${o.customerName}</td>
                <td>₹${o.total}</td>
                <td><span class="badge ${getStatusBadgeClass(o.status)}">${o.status}</span></td>
            </tr>
        `).join("");
    }

    // 4. Delivery Agents List
    const agentBody = document.getElementById("m-agents-body");
    if (agentBody) {
        agentBody.innerHTML = agents.map(a => `
            <tr>
                <td><strong>${a.name}</strong></td>
                <td>${a.vehicleInfo}</td>
                <td>${a.mobile}</td>
                <td><span class="badge ${a.verified ? 'badge-success' : 'badge-danger'}">${a.verified ? 'Approved' : 'Pending'}</span></td>
            </tr>
        `).join("");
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
