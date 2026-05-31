// ============================================
// AIMS — API Layer (Mock → Flask)
// Swap BASE_URL to Flask when backend is ready
// ============================================
const USE_MOCK = true; // Set false when Flask backend is ready
const BASE_URL = "http://localhost:5000/api";
// ============================================
// MOCK DATA
// ============================================
let mockProducts = [
    {
        id: "PROD001",
        name: "Clean Code",
        category: "Book",
        creator: "Robert C. Martin",
        price: 350000,
        stock: 25,
        description: "A comprehensive guide to writing clean, maintainable code.",
    },
    {
        id: "PROD002",
        name: "Design Patterns",
        category: "DVD",
        creator: "Gang of Four",
        price: 200000,
        stock: 15,
        description: "Elements of Reusable Object-Oriented Software.",
    },
    {
        id: "PROD003",
        name: "The Beatles - Abbey Road",
        category: "CD",
        creator: "The Beatles",
        price: 140000,
        stock: 30,
        description: "Classic album by The Beatles.",
    },
    {
        id: "PROD004",
        name: "Refactoring",
        category: "Book",
        creator: "Martin Fowler",
        price: 400000,
        stock: 8,
        description: "Improving the design of existing code.",
    },
    {
        id: "PROD005",
        name: "Inception",
        category: "DVD",
        creator: "Christopher Nolan",
        price: 420000,
        stock: 12,
        description: "Mind-bending sci-fi thriller.",
    },
    {
        id: "PROD006",
        name: "Pink Floyd - The Wall",
        category: "CD",
        creator: "Pink Floyd",
        price: 350000,
        stock: 0,
        description: "Iconic concept album.",
    },
    {
        id: "PROD007",
        name: "Code Complete",
        category: "Book",
        creator: "Steve McConnell",
        price: 350000,
        stock: 20,
        description: "A practical handbook of software construction.",
    },
    {
        id: "PROD008",
        name: "Head First Design Patterns",
        category: "Book",
        creator: "Eric Freeman",
        price: 450000,
        stock: 5,
        description: "Design patterns in a visual, engaging way.",
    },
    {
        id: "PROD009",
        name: "Tuoi Tre Newspaper",
        category: "Newspaper",
        creator: "Tuoi Tre",
        price: 5000,
        stock: 100,
        description: "Daily Vietnamese newspaper.",
    },
];
let mockOrders = [
    {
        id: "ORD001",
        customerName: "Nguyen Van A",
        orderDate: "2026-04-15",
        totalAmount: 550000,
        status: "Pending",
    },
    {
        id: "ORD002",
        customerName: "Tran Thi B",
        orderDate: "2026-04-16",
        totalAmount: 280000,
        status: "Pending",
    },
    {
        id: "ORD003",
        customerName: "Le Van C",
        orderDate: "2026-04-17",
        totalAmount: 750000,
        status: "Approved",
    },
    {
        id: "ORD004",
        customerName: "Pham Thi D",
        orderDate: "2026-04-18",
        totalAmount: 180000,
        status: "Rejected",
    },
    {
        id: "ORD005",
        customerName: "Hoang Van E",
        orderDate: "2026-04-19",
        totalAmount: 420000,
        status: "Pending",
    },
    {
        id: "ORD006",
        customerName: "Nguyen Thi F",
        orderDate: "2026-04-19",
        totalAmount: 1250000,
        status: "Pending",
    },
];
let nextProductId = 10;
// ============================================
// MOCK HELPERS
// ============================================
function delay(ms = 300) {
    return new Promise((r) => setTimeout(r, ms));
}
function generateProductId() {
    return "PROD" + String(nextProductId++).padStart(3, "0");
}
// ============================================
// PRODUCT API
// ============================================
export async function getProducts() {
    if (USE_MOCK) {
        await delay();
        return [...mockProducts];
    }
    const res = await fetch(`${BASE_URL}/products`);
    const json = await res.json();
    return json.data ?? [];
}
export async function getProductById(id) {
    if (USE_MOCK) {
        await delay();
        return mockProducts.find((p) => p.id === id) ?? null;
    }
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok)
        return null;
    const json = await res.json();
    return json.data ?? null;
}
export async function createProduct(payload) {
    if (USE_MOCK) {
        await delay();
        const newProduct = { id: generateProductId(), ...payload };
        mockProducts.push(newProduct);
        return newProduct;
    }
    const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!json.success || !json.data)
        throw new Error(json.message ?? "Create failed");
    return json.data;
}
export async function updateProduct(id, payload) {
    if (USE_MOCK) {
        await delay();
        const idx = mockProducts.findIndex((p) => p.id === id);
        if (idx === -1)
            throw new Error("Product not found");
        const existing = mockProducts[idx];
        if (!existing)
            throw new Error("Product not found");
        const updated = { ...existing, ...payload };
        mockProducts[idx] = updated;
        return updated;
    }
    const res = await fetch(`${BASE_URL}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!json.success || !json.data)
        throw new Error(json.message ?? "Update failed");
    return json.data;
}
export async function deleteProduct(id) {
    if (USE_MOCK) {
        await delay();
        mockProducts = mockProducts.filter((p) => p.id !== id);
        return;
    }
    const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!json.success)
        throw new Error(json.message ?? "Delete failed");
}
// ============================================
// ORDER API
// ============================================
export async function getOrders() {
    if (USE_MOCK) {
        await delay();
        return [...mockOrders];
    }
    const res = await fetch(`${BASE_URL}/orders`);
    const json = await res.json();
    return json.data ?? [];
}
// ============================================
// ORDER DETAIL MOCK DATA
// ============================================
const mockOrderDetails = [
    {
        id: "ORD001",
        customerName: "Nguyen Van A",
        customerEmail: "vana@email.com",
        customerPhone: "0901234567",
        deliveryAddress: "123 Nguyen Trai, Thanh Xuan, Ha Noi",
        orderDate: "2026-04-15",
        totalAmount: 550000,
        status: "Pending",
        subtotal: 490000,
        shippingFee: 20000,
        vat: 49000,
        items: [
            {
                productId: "PROD001",
                productName: "Clean Code",
                category: "Book",
                quantity: 1,
                unitPrice: 350000,
            },
            {
                productId: "PROD003",
                productName: "Abbey Road (CD)",
                category: "CD",
                quantity: 1,
                unitPrice: 140000,
            },
        ],
    },
    {
        id: "ORD002",
        customerName: "Tran Thi B",
        customerEmail: "thib@email.com",
        customerPhone: "0912345678",
        deliveryAddress: "45 Le Loi, Q1, Ho Chi Minh City",
        orderDate: "2026-04-16",
        totalAmount: 280000,
        status: "Pending",
        subtotal: 250000,
        shippingFee: 20000,
        vat: 25000,
        items: [
            {
                productId: "PROD004",
                productName: "Refactoring",
                category: "Book",
                quantity: 1,
                unitPrice: 250000,
            },
        ],
    },
    {
        id: "ORD003",
        customerName: "Le Van C",
        customerEmail: "vanc@email.com",
        customerPhone: "0923456789",
        deliveryAddress: "78 Hung Vuong, Hue",
        orderDate: "2026-04-17",
        totalAmount: 750000,
        status: "Approved",
        subtotal: 680000,
        shippingFee: 20000,
        vat: 68000,
        items: [
            {
                productId: "PROD005",
                productName: "Inception (DVD)",
                category: "DVD",
                quantity: 1,
                unitPrice: 420000,
            },
            {
                productId: "PROD007",
                productName: "Code Complete",
                category: "Book",
                quantity: 1,
                unitPrice: 260000,
            },
        ],
    },
    {
        id: "ORD004",
        customerName: "Pham Thi D",
        customerEmail: "thid@email.com",
        customerPhone: "0934567890",
        deliveryAddress: "12 Tran Phu, Da Nang",
        orderDate: "2026-04-18",
        totalAmount: 180000,
        status: "Rejected",
        subtotal: 140000,
        shippingFee: 20000,
        vat: 14000,
        items: [
            {
                productId: "PROD003",
                productName: "Abbey Road (CD)",
                category: "CD",
                quantity: 1,
                unitPrice: 140000,
            },
        ],
    },
    {
        id: "ORD005",
        customerName: "Hoang Van E",
        customerEmail: "vane@email.com",
        customerPhone: "0945678901",
        deliveryAddress: "56 Phan Chu Trinh, Hai Phong",
        orderDate: "2026-04-19",
        totalAmount: 420000,
        status: "Pending",
        subtotal: 380000,
        shippingFee: 20000,
        vat: 38000,
        items: [
            {
                productId: "PROD002",
                productName: "Design Patterns (DVD)",
                category: "DVD",
                quantity: 1,
                unitPrice: 200000,
            },
            {
                productId: "PROD006",
                productName: "Pink Floyd - The Wall",
                category: "CD",
                quantity: 1,
                unitPrice: 180000,
            },
        ],
    },
    {
        id: "ORD006",
        customerName: "Nguyen Thi F",
        customerEmail: "thif@email.com",
        customerPhone: "0956789012",
        deliveryAddress: "99 Ba Trieu, Hoan Kiem, Ha Noi",
        orderDate: "2026-04-19",
        totalAmount: 1250000,
        status: "Pending",
        subtotal: 1130000,
        shippingFee: 20000,
        vat: 113000,
        items: [
            {
                productId: "PROD001",
                productName: "Clean Code",
                category: "Book",
                quantity: 2,
                unitPrice: 350000,
            },
            {
                productId: "PROD008",
                productName: "Head First Design Patterns",
                category: "Book",
                quantity: 1,
                unitPrice: 450000,
            },
        ],
    },
];
// In-memory status updates (mirrors mockOrders)
const orderStatusMap = new Map();
export async function getOrderById(id) {
    if (USE_MOCK) {
        await delay();
        const detail = mockOrderDetails.find((o) => o.id === id);
        if (!detail)
            return null;
        // Apply any in-memory status updates
        const updatedStatus = orderStatusMap.get(id);
        return { ...detail, status: updatedStatus ?? detail.status };
    }
    const res = await fetch(`${BASE_URL}/orders/${id}`);
    if (!res.ok)
        return null;
    const json = await res.json();
    return json.data ?? null;
}
export async function updateOrderStatus(id, status) {
    if (USE_MOCK) {
        await delay();
        orderStatusMap.set(id, status);
        // Also update mockOrders list so the table reflects it
        const order = mockOrders.find((o) => o.id === id);
        if (order)
            order.status = status;
        return;
    }
    const res = await fetch(`${BASE_URL}/orders/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (!json.success)
        throw new Error(json.message ?? "Update status failed");
}
//# sourceMappingURL=api.js.map