const CART_KEY = "aims_cart";
function loadCart() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    catch {
        return [];
    }
}
function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
}
export function getCart() {
    return loadCart();
}
export function getCartCount() {
    return loadCart().reduce((sum, i) => sum + i.quantity, 0);
}
export function addToCart(product, quantity = 1) {
    const cart = loadCart();
    const existing = cart.find((i) => i.product.id === product.id);
    const requestedQuantity = Number.isFinite(quantity) ? quantity : 1;
    const safeQuantity = Math.max(1, Math.min(requestedQuantity, product.stock));
    if (existing) {
        existing.quantity = Math.min(existing.quantity + safeQuantity, product.stock);
    }
    else {
        cart.push({ product, quantity: safeQuantity });
    }
    saveCart(cart);
}
export function updateQuantity(productId, quantity) {
    const cart = loadCart();
    const item = cart.find((i) => i.product.id === productId);
    if (item) {
        const requestedQuantity = Number.isFinite(quantity) ? quantity : 1;
        item.quantity = Math.max(1, Math.min(requestedQuantity, item.product.stock));
        saveCart(cart);
    }
}
export function removeFromCart(productId) {
    saveCart(loadCart().filter((i) => i.product.id !== productId));
}
export function clearCart() {
    localStorage.removeItem(CART_KEY);
}
export function getCartTotals() {
    const cart = loadCart();
    const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const vat = Math.round(subtotal * 0.1);
    return { subtotal, vat, total: subtotal + vat };
}
//# sourceMappingURL=cart.service.js.map