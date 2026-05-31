import { getProducts, getProductById } from "../../shared/ts/api.js";
export { getProducts, getProductById };
export function filterByCategory(products, category) {
    if (category === "all")
        return products;
    return products.filter((p) => p.category === category);
}
export function filterBySearch(products, query) {
    const q = query.toLowerCase().trim();
    if (!q)
        return products;
    return products.filter((p) => p.name.toLowerCase().includes(q) || p.creator.toLowerCase().includes(q));
}
export function filterByMaxPrice(products, maxPrice) {
    if (!maxPrice)
        return products;
    return products.filter((p) => p.price <= maxPrice);
}
export function getCategoryIcon(category) {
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
//# sourceMappingURL=product.service.js.map