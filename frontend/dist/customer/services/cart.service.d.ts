import type { Product } from "../../shared/ts/types.js";
export interface CartItem {
    product: Product;
    quantity: number;
}
export declare function getCart(): CartItem[];
export declare function getCartCount(): number;
export declare function addToCart(product: Product, quantity?: number): void;
export declare function updateQuantity(productId: string, quantity: number): void;
export declare function removeFromCart(productId: string): void;
export declare function clearCart(): void;
export declare function getCartTotals(): {
    subtotal: number;
    vat: number;
    total: number;
};
//# sourceMappingURL=cart.service.d.ts.map