// LOCIVO Delivery Agent Module

function getActiveAgentId() {
    const user = getLoggedInUser();
    return user ? user.agentId : null;
}

function getAgentDetails() {
    const agentId = getActiveAgentId();
    const agents = LocivoDb.get("agents");
    return agents.find(a => a.id === agentId);
}

function renderDeliveryDashboard() {
    const agent = getAgentDetails();
    if (!agent) return;

    // Load metrics
    const orders = LocivoDb.get("orders");
    
    // Earnings calculation: Sum delivery fees of orders delivered by this agent
    const myDeliveries = orders.filter(o => o.deliveryAgentId === agent.id);
    const deliveredCount = myDeliveries.filter(o => o.status === "Delivered").length;
    const totalEarnings = myDeliveries.filter(o => o.status === "Delivered").reduce((sum, o) => sum + o.deliveryCharge, 0);

    document.getElementById("earnings-amount").innerText = `₹${totalEarnings}`;
    document.getElementById("completed-trips").innerText = deliveredCount;

    // Load jobs
    renderJobsList(agent.id, orders);
}

function renderJobsList(agentId, orders) {
    const jobsList = document.getElementById("available-jobs-list");
    const activeJobContainer = document.getElementById("active-job-container");
    if (!jobsList || !activeJobContainer) return;

    // Active Delivery: Order assigned to this agent that is not yet delivered or rejected
    const activeOrder = orders.find(o => o.deliveryAgentId === agentId && o.status !== "Delivered" && o.status !== "Rejected");

    if (activeOrder) {
        // Render Active Delivery Panel
        activeJobContainer.innerHTML = `
            <div class="glass-panel" style="padding:2rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
                    <h3 style="font-weight:700; color:var(--primary);">Active Delivery Assignment</h3>
                    <span class="badge badge-info">${activeOrder.status}</span>
                </div>
                
                <div class="delivery-route-info">
                    <div class="route-node pickup">
                        <strong>PICKUP:</strong> ${activeOrder.shopName}
                        <div style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Address: ${activeOrder.shopName} Storefront</div>
                    </div>
                    <div class="route-node drop">
                        <strong>DROP-OFF:</strong> ${activeOrder.customerName}
                        <div style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Address: ${activeOrder.customerAddress}</div>
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color); padding:1rem 0; margin-bottom:1.5rem;">
                    <div>
                        <span style="font-size:0.85rem; color:var(--text-muted); display:block;">Payout Fee</span>
                        <strong style="font-size:1.15rem; color:var(--success);">₹${activeOrder.deliveryCharge}</strong>
                    </div>
                    <div>
                        <span style="font-size:0.85rem; color:var(--text-muted); display:block;">Est. Distance</span>
                        <strong>${activeOrder.distance.toFixed(1)} km</strong>
                    </div>
                </div>

                <div style="display:flex; gap:0.5rem; justify-content:flex-end;">
                    ${activeOrder.status === "Ready" || activeOrder.status === "Accepted" ? `
                        <button class="btn btn-primary" onclick="transitionJob('${activeOrder.id}', 'OutForDelivery')" style="width:100%; padding:0.9rem;">Confirm Pickup & Start Navigation</button>
                    ` : activeOrder.status === "OutForDelivery" ? `
                        <button class="btn btn-primary" onclick="transitionJob('${activeOrder.id}', 'Delivered')" style="width:100%; padding:0.9rem; background:var(--success);">Confirm Drop-off (Delivered)</button>
                    ` : `
                        <span style="color:var(--text-muted); font-size:0.9rem;">Waiting for Merchant to prepare order...</span>
                    `}
                </div>
            </div>
        `;
    } else {
        activeJobContainer.innerHTML = `
            <div class="glass-panel" style="padding:3rem 2rem; text-align:center; color:var(--text-muted);">
                <span style="font-size:3rem;">🚴</span>
                <h3 style="margin-top:1rem; font-weight:700;">No active delivery job</h3>
                <p style="font-size:0.9rem; margin-top:0.5rem;">Accept a delivery job from the list on the right to start earning.</p>
            </div>
        `;
    }

    // Available jobs: Orders marked as Placed/Accepted/Ready with no agent assigned yet
    const available = orders.filter(o => !o.deliveryAgentId && (o.status === "Placed" || o.status === "Accepted" || o.status === "Ready"));

    if (available.length === 0) {
        jobsList.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:3rem 0;">Checking for nearby delivery requests...</p>`;
    } else {
        jobsList.innerHTML = available.map(job => `
            <div class="delivery-card glass-panel animate-fade">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:700; color:var(--text-primary); font-size:0.95rem;">Job ID: ${job.id}</span>
                    <span class="badge badge-warning" style="font-size:0.75rem;">${job.status}</span>
                </div>
                
                <div style="font-size:0.9rem; color:var(--text-secondary);">
                    🏪 <strong>Pickup:</strong> ${job.shopName} <br>
                    🏡 <strong>Drop:</strong> ${job.customerAddress}
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px dashed var(--border-color); padding-top:0.75rem; margin-top:0.25rem;">
                    <div>
                        <span style="font-size:0.8rem; color:var(--text-muted);">Payout</span>
                        <strong style="color:var(--success); font-size:1rem; display:block;">₹${job.deliveryCharge}</strong>
                    </div>
                    <div>
                        <span style="font-size:0.8rem; color:var(--text-muted);">Distance</span>
                        <strong style="display:block;">${job.distance.toFixed(1)} km</strong>
                    </div>
                    <button class="btn btn-primary" onclick="acceptDeliveryJob('${job.id}')" style="padding:0.4rem 0.8rem; font-size:0.8rem;" ${activeOrder ? 'disabled title="Complete your active job first"' : ''}>Accept Delivery</button>
                </div>
            </div>
        `).join("");
    }
}

function acceptDeliveryJob(orderId) {
    const agentId = getActiveAgentId();
    if (!agentId) return;

    const orders = LocivoDb.get("orders");
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        orders[index].deliveryAgentId = agentId;
        LocivoDb.set("orders", orders);
        renderDeliveryDashboard();
        showNotification("Delivery task accepted successfully!", "success");
    }
}

function transitionJob(orderId, nextStatus) {
    const orders = LocivoDb.get("orders");
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        orders[index].status = nextStatus;
        LocivoDb.set("orders", orders);
        renderDeliveryDashboard();
        showNotification(`Order status updated to: ${nextStatus}`, "success");
    }
}
