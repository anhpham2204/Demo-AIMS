import { getProducts, getProductById } from "../../shared/ts/api.js";
import type { Product, ProductCategory } from "../../shared/ts/types.js";
export { getProducts, getProductById };
export declare function filterByCategory(products: Product[], category: ProductCategory | "all"): Product[];
export declare function filterBySearch(products: Product[], query: string): Product[];
export declare function filterByMaxPrice(products: Product[], maxPrice: number | null): Product[];
export declare function getCategoryIcon(category: string): string;
//# sourceMappingURL=product.service.d.ts.map