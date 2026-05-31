import type { Product } from "../../shared/ts/types.js";

export interface CartItem {
  product: Product;
  quantity: number;
}

const CART_KEY = "aims_cart";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function getCart(): CartItem[] {
  return loadCart();
}

export function getCartCount(): number {
  return loadCart().reduce((sum, i) => sum + i.quantity, 0);
}

export function addToCart(product: Product, quantity = 1): void {
  const cart = loadCart();
  const existing = cart.find((i) => i.product.id === product.id);
  const requestedQuantity = Number.isFinite(quantity) ? quantity : 1;
  const safeQuantity = Math.max(1, Math.min(requestedQuantity, product.stock));

  if (existing) {
    existing.quantity = Math.min(existing.quantity + safeQuantity, product.stock);
  } else {
    cart.push({ product, quantity: safeQuantity });
  }
  saveCart(cart);
}

export function updateQuantity(productId: string, quantity: number): void {
  const cart = loadCart();
  const item = cart.find((i) => i.product.id === productId);
  if (item) {
    const requestedQuantity = Number.isFinite(quantity) ? quantity : 1;
    item.quantity = Math.max(1, Math.min(requestedQuantity, item.product.stock));
    saveCart(cart);
  }
}

export function removeFromCart(productId: string): void {
  saveCart(loadCart().filter((i) => i.product.id !== productId));
}

export function clearCart(): void {
  localStorage.removeItem(CART_KEY);
}

export function getCartTotals(): {
  subtotal: number;
  vat: number;
  total: number;
} {
  const cart = loadCart();
  const subtotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );
  const vat = Math.round(subtotal * 0.1);
  return { subtotal, vat, total: subtotal + vat };
}
