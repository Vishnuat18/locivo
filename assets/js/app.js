// LOCIVO Global Shared Module & Mock Data Database

const MOCK_SHOPS = [
    {
        id: "shop_1",
        name: "Spice Junction",
        ownerName: "Rajesh Kumar",
        mobile: "9876543210",
        email: "rajesh@spice.com",
        address: "12, Food Street, Near Metro Station",
        category: "Street Food",
        rating: 4.8,
        distance: 1.2,
        status: "Open",
        verified: true,
        image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
        id: "shop_2",
        name: "FreshMart Grocers",
        ownerName: "Sunita Sharma",
        mobile: "9876543211",
        email: "sunita@freshmart.com",
        address: "Block C, Market Road",
        category: "Grocery",
        rating: 4.5,
        distance: 2.8,
        status: "Open",
        verified: true,
        image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
        id: "shop_3",
        name: "Sweet Treats Bakery",
        ownerName: "Alan D'Souza",
        mobile: "9876543212",
        email: "alan@sweettreats.com",
        address: "G-5, Mall Road, City Center",
        category: "Bakery",
        rating: 4.6,
        distance: 4.5,
        status: "Open",
        verified: true,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
        id: "shop_4",
        name: "Organic Orchards",
        ownerName: "Amit Patel",
        mobile: "9876543213",
        email: "amit@organic.com",
        address: "Shop 14, Green Plaza",
        category: "Fruits",
        rating: 4.2,
        distance: 0.8,
        status: "Open",
        verified: true,
        image: "https://images.unsplash.com/photo-1610832958506-ee56336191d1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
        id: "shop_5",
        name: "Pencil & Paper Shop",
        ownerName: "Vijay Mehta",
        mobile: "9876543214",
        email: "vijay@pencilpaper.com",
        address: "Opposite High School, Main St",
        category: "Stationery",
        rating: 4.4,
        distance: 5.6,
        status: "Open",
        verified: true,
        image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
        id: "shop_6",
        name: "Golden Grain Millers",
        ownerName: "Gurpreet Singh",
        mobile: "9876543215",
        email: "gurpreet@goldengrains.com",
        address: "Plot 45, Industrial Area Phase 1",
        category: "Flour Mills",
        rating: 4.7,
        distance: 7.2,
        status: "Open",
        verified: true,
        image: "https://images.unsplash.com/photo-1574325131876-a799dc3e936d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
];

const MOCK_PRODUCTS = [
    // Spice Junction (Street Food)
    { id: "prod_1", shopId: "shop_1", name: "Samosa (Plate of 2)", price: 40, description: "Crispy fried pastry filled with spiced potatoes and peas. Served with sweet and spicy chutneys.", stock: 50, image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_2", shopId: "shop_1", name: "Paneer Tikka Roll", price: 120, description: "Grilled marinated paneer wrapped in a soft flatbread with mint chutney and fresh onions.", stock: 20, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_3", shopId: "shop_1", name: "Chole Bhature", price: 90, description: "Spicy chickpeas curry served with two fluffy deep-fried leavened sourdough bread.", stock: 35, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60" },

    // FreshMart Grocers (Grocery)
    { id: "prod_4", shopId: "shop_2", name: "Basmati Rice (1kg)", price: 110, description: "Premium long-grain fragrant white basmati rice.", stock: 100, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_5", shopId: "shop_2", name: "Sunflower Oil (1L)", price: 145, description: "Refined sunflower oil for healthy cooking.", stock: 40, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_6", shopId: "shop_2", name: "Toor Dal (1kg)", price: 160, description: "Polished and sorted split pigeon peas.", stock: 80, image: "https://images.unsplash.com/photo-1547058886-488f280a94c0?w=500&auto=format&fit=crop&q=60" },

    // Sweet Treats Bakery (Bakery)
    { id: "prod_7", shopId: "shop_3", name: "Chocolate Fudge Cake (Half Kg)", price: 350, description: "Rich, moist chocolate cake layered with decadent chocolate fudge frosting.", stock: 10, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_8", shopId: "shop_3", name: "Butter Croissant (Pack of 2)", price: 80, description: "Flaky, buttery French pastries baked fresh daily.", stock: 15, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_9", shopId: "shop_3", name: "Milk Bread (400g)", price: 45, description: "Soft, sliced white milk bread perfect for sandwiches.", stock: 30, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60" },

    // Organic Orchards (Fruits)
    { id: "prod_10", shopId: "shop_4", name: "Apples (1kg)", price: 180, description: "Sweet and crisp premium Royal Gala apples.", stock: 25, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=60" },
    { id: "prod_11", shopId: "shop_4", name: "Bananas (1 Dozen)", price: 60, description: "Ripe, sweet Cavendish bananas.", stock: 50, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60" },

    // Pencil & Paper Shop (Stationery)
    { id: "prod_12", shopId: "shop_5", name: "Classmate Notebook (A4, 172 Pgs)", price: 70, description: "Single-line ruled long notebook with high-quality papers.", stock: 150, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=60" },

    // Golden Grain Millers (Flour Mills)
    { id: "prod_13", shopId: "shop_6", name: "Fresh Chakki Atta (5kg)", price: 240, description: "100% whole wheat stone-ground flour containing natural bran and nutrients.", stock: 60, image: "https://images.unsplash.com/photo-1574325131876-a799dc3e936d?w=500&auto=format&fit=crop&q=60" }
];

const MOCK_DELIVERY_AGENTS = [
    {
        id: "agent_1",
        name: "Rahul Verma",
        mobile: "9000011111",
        vehicleInfo: "Honda Activa (MH-12-AB-1234)",
        verified: true,
        earnings: 750,
        status: "Active"
    }
];

class LocivoDb {
    static init() {
        if (!localStorage.getItem("locivo_initialized")) {
            localStorage.setItem("locivo_shops", JSON.stringify(MOCK_SHOPS));
            localStorage.setItem("locivo_products", JSON.stringify(MOCK_PRODUCTS));
            localStorage.setItem("locivo_agents", JSON.stringify(MOCK_DELIVERY_AGENTS));
            localStorage.setItem("locivo_orders", JSON.stringify([]));
            localStorage.setItem("locivo_users", JSON.stringify([
                { id: "user_customer", email: "customer@locivo.com", password: "password", role: "customer", name: "Aman Sen", address: "Apt 201, Heights Residency, City Center" },
                { id: "user_shop", email: "shop@locivo.com", password: "password", role: "shop", name: "Rajesh Kumar", shopId: "shop_1" },
                { id: "user_agent", email: "delivery@locivo.com", password: "password", role: "delivery", name: "Rahul Verma", agentId: "agent_1" },
                { id: "user_admin", email: "admin@locivo.com", password: "password", role: "admin", name: "System Admin" }
            ]));
            localStorage.setItem("locivo_initialized", "true");
        }
    }

    static get(key) {
        return JSON.parse(localStorage.getItem(`locivo_${key}`) || "[]");
    }

    static set(key, value) {
        localStorage.setItem(`locivo_${key}`, JSON.stringify(value));
    }
}

// Global Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem("locivo_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("locivo_theme", newTheme);
}

// Distance Charge Logic
function getDeliveryCharge(distance) {
    if (distance <= 2) return 20;
    if (distance <= 5) return 35;
    if (distance <= 8) return 50;
    if (distance <= 10) return 70;
    return 100; // default for longer distance
}

// Global Notification Engine
function showNotification(message, type = "info") {
    const container = document.getElementById("notification-container") || createNotificationContainer();
    const notification = document.createElement("div");
    notification.className = `notification glass-panel animate-fade notification-${type}`;
    notification.style.cssText = `
        padding: 1rem 1.5rem;
        margin-bottom: 0.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--glass-shadow);
        border-left: 5px solid ${type === 'success' ? 'var(--success)' : type === 'danger' ? 'var(--danger)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)'};
        color: var(--text-primary);
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-width: 300px;
        z-index: 1000;
    `;
    
    notification.innerHTML = `
        <span>${message}</span>
        <button style="background:none; border:none; cursor:pointer; font-size:1.1rem; color:var(--text-muted); margin-left:1rem;">&times;</button>
    `;
    
    notification.querySelector("button").onclick = () => {
        notification.remove();
    };
    
    container.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-10px)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function createNotificationContainer() {
    const container = document.createElement("div");
    container.id = "notification-container";
    container.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
    `;
    document.body.appendChild(container);
    return container;
}

// Global Header injecter helper for all dashboard files
function injectHeader(title, role = "") {
    const header = document.querySelector("header");
    if (!header) return;

    let profileUrl = "#";
    if (role === "customer") profileUrl = "../customer/profile.html";
    else if (role === "shop") profileUrl = "../shop/dashboard.html";
    else if (role === "delivery") profileUrl = "../delivery/dashboard.html";
    else if (role === "admin") profileUrl = "../admin/dashboard.html";

    header.className = "glass-panel";
    header.innerHTML = `
        <div class="logo-container" onclick="window.location.href='/'">
            <span class="logo-icon">L</span>
            <span class="logo-text">LOCIVO</span>
        </div>
        <h2 style="font-size: 1.25rem; font-weight: 600; text-transform: capitalize;">${title}</h2>
        <div class="nav-actions">
            <button class="theme-switch" id="themeBtn" aria-label="Toggle Theme">
                🌓
            </button>
            ${role ? `
            <a href="${profileUrl}" class="btn btn-secondary btn-icon" style="text-decoration:none;">
                👤
            </a>
            <button class="btn btn-secondary" onclick="logout()" style="padding: 0.5rem 1rem;">
                Logout
            </button>
            ` : ""}
        </div>
    `;

    document.getElementById("themeBtn").addEventListener("click", () => {
        toggleTheme();
    });
}

function getLoggedInUser() {
    return JSON.parse(localStorage.getItem("locivo_active_user") || "null");
}

function logout() {
    localStorage.removeItem("locivo_active_user");
    window.location.href = "/role-selection.html";
}

// Auto Init
LocivoDb.init();
initTheme();
