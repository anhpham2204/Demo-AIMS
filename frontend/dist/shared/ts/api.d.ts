import { Product, Order, OrderDetail, CreateProductPayload, UpdateProductPayload } from "./types.js";
export declare function getProducts(): Promise<Product[]>;
export declare function getProductById(id: string): Promise<Product | null>;
export declare function createProduct(payload: CreateProductPayload): Promise<Product>;
export declare function updateProduct(id: string, payload: UpdateProductPayload): Promise<Product>;
export declare function deleteProduct(id: string): Promise<void>;
export declare function getOrders(): Promise<Order[]>;
export declare function getOrderById(id: string): Promise<OrderDetail | null>;
export declare function updateOrderStatus(id: string, status: "Approved" | "Rejected"): Promise<void>;
//# sourceMappingURL=api.d.ts.map