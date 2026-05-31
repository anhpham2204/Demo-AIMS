// ============================================
// AIMS — Shared Types & Interfaces
// ============================================

export type ProductCategory = "Book" | "CD" | "DVD" | "Newspaper";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  creator: string;
  price: number;
  stock: number;
  description?: string | undefined;
  imageUrl?: string | undefined;
}

export interface CreateProductPayload {
  name: string;
  category: ProductCategory;
  creator: string;
  price: number;
  stock: number;
  description?: string | undefined;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

export type OrderStatus = "Pending" | "Approved" | "Rejected";

export interface Order {
  id: string;
  customerName: string;
  orderDate: string; // DD/MM/YYYY
  totalAmount: number;
  status: OrderStatus;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  quantity: number;
  unitPrice: number;
}

export interface OrderDetail extends Order {
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  vat: number;
}
