// ============================================
// AIMS — Shared Utilities
// ============================================
/** Format number to VND: 250000 → "250,000 VND" */
export function formatCurrency(value) {
    return value.toLocaleString("vi-VN") + " VND";
}
/** Format date string DD/MM/YYYY */
export function formatDate(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d.getTime()))
        return dateStr;
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
}
/** Get today as DD/MM/YYYY */
export function todayFormatted() {
    return formatDate(new Date().toISOString());
}
/** Validate email */
export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
/** Validate phone (Vietnam: 10 digits starting with 0) */
export function isValidPhone(phone) {
    return /^0\d{9}$/.test(phone.trim());
}
/** Get creator label based on category */
export function getCreatorLabel(category) {
    switch (category) {
        case "Book":
            return "Author";
        case "CD":
            return "Artist";
        case "DVD":
            return "Director";
        case "Newspaper":
            return "Publisher";
        default:
            return "Creator";
    }
}
/** Get stock display info */
export function getStockDisplay(stock) {
    if (stock === 0)
        return { text: "Out of Stock", cssClass: "stock-out" };
    if (stock <= 10)
        return { text: `Low Stock (${stock})`, cssClass: "stock-low" };
    return { text: String(stock), cssClass: "stock-normal" };
}
/** Get URL param */
export function getParam(key) {
    return new URLSearchParams(window.location.search).get(key);
}
/** Navigate to a URL */
export function navigate(url) {
    window.location.href = url;
}
//# sourceMappingURL=utils.js.map