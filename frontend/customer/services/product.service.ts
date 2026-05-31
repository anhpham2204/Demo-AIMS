import { getProducts, getProductById } from "../../shared/ts/api.js";
import type { Product, ProductCategory } from "../../shared/ts/types.js";

export { getProducts, getProductById };

export function filterByCategory(
  products: Product[],
  category: ProductCategory | "all",
): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function filterBySearch(products: Product[], query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) || p.creator.toLowerCase().includes(q),
  );
}

export function filterByMaxPrice(
  products: Product[],
  maxPrice: number | null,
): Product[] {
  if (!maxPrice) return products;
  return products.filter((p) => p.price <= maxPrice);
}

export function getCategoryIcon(category: string): string {
  switch (category) {
    case "Book":
      return "menu_book";
    case "CD":
      return "album";
    case "DVD":
      return "movie";
    case "Newspaper":
      return "newspaper";
    default:
      return "inventory_2";
  }
}
