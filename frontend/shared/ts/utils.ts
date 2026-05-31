// ============================================
// AIMS — Shared Utilities
// ============================================

/** Format number to VND: 250000 → "250,000 VND" */
export function formatCurrency(value: number): string {
  return value.toLocaleString("vi-VN") + " VND";
}

/** Format date string DD/MM/YYYY */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/** Get today as DD/MM/YYYY */
export function todayFormatted(): string {
  return formatDate(new Date().toISOString());
}

/** Validate email */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Validate phone (Vietnam: 10 digits starting with 0) */
export function isValidPhone(phone: string): boolean {
  return /^0\d{9}$/.test(phone.trim());
}

/** Get creator label based on category */
export function getCreatorLabel(category: string): string {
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
export function getStockDisplay(stock: number): {
  text: string;
  cssClass: string;
} {
  if (stock === 0) return { text: "Out of Stock", cssClass: "stock-out" };
  if (stock <= 10)
    return { text: `Low Stock (${stock})`, cssClass: "stock-low" };
  return { text: String(stock), cssClass: "stock-normal" };
}

/** Get URL param */
export function getParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key);
}

/** Navigate to a URL */
export function navigate(url: string): void {
  window.location.href = url;
}
