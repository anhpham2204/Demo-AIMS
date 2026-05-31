import {
  renderNavbar,
  renderHelpPopup,
  openHelp,
} from "../../components/navbar.js";
import {
  getProducts,
  filterByCategory,
  filterBySearch,
  filterByMaxPrice,
  getCategoryIcon,
} from "../../services/product.service.js";
import { formatCurrency, getParam } from "../../../shared/ts/utils.js";
import type { Product, ProductCategory } from "../../../shared/ts/types.js";

const PAGE_SIZE = 20;
let allProducts: Product[] = [];
let filtered: Product[] = [];
let currentPage = 1;
let activeCategory: ProductCategory | "all" = "all";

const grid = document.getElementById("product-grid")!;
const pagination = document.getElementById("pagination")!;
const priceFilter = document.getElementById(
  "price-filter",
) as HTMLSelectElement;
const sidebarList = document.getElementById("sidebar-list")!;

async function init() {
  renderNavbar("home");
  renderHelpPopup();
  document.getElementById("help-link")?.addEventListener("click", openHelp);

  allProducts = await getProducts();

  // Pre-apply search from URL
  const searchQuery = getParam("search") ?? "";
  if (searchQuery) {
    const input = document.getElementById(
      "search-input",
    ) as HTMLInputElement | null;
    if (input) input.value = searchQuery;
  }

  applyFilters(searchQuery);
}

function applyFilters(searchOverride?: string) {
  const searchInput = document.getElementById(
    "search-input",
  ) as HTMLInputElement | null;
  const query = searchOverride ?? searchInput?.value ?? "";
  const priceRange = priceFilter.value;

  filtered = filterByCategory(allProducts, activeCategory);
  filtered = filterBySearch(filtered, query);
  filtered = filterByPriceRange(filtered, priceRange);

  currentPage = 1;
  renderGrid();
  renderPagination();
}

function renderGrid() {
  const start = (currentPage - 1) * PAGE_SIZE;
  const page = filtered.slice(start, start + PAGE_SIZE);

  if (page.length === 0) {
    grid.innerHTML = `<div class="grid-empty"><span class="material-icons" style="font-size:48px;display:block;margin-bottom:8px">search_off</span>No products found.</div>`;
    return;
  }

  grid.innerHTML = page
    .map(
      (p) => `
    <div class="product-card" onclick="window.location.href='../product-detail/index.html?id=${p.id}'">
      <div class="product-thumb">
        <span class="material-icons">${getCategoryIcon(p.category)}</span>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-creator">${p.creator}</div>
        <div class="product-price">${formatCurrency(p.price)}</div>
      </div>
    </div>`,
    )
    .join("");
}

function renderPagination() {
  const total = Math.ceil(filtered.length / PAGE_SIZE);
  if (total <= 1) {
    pagination.innerHTML = "";
    return;
  }

  const pages: (number | "...")[] = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    pages.push(1, 2, 3);
    if (currentPage > 4) pages.push("...");
    if (currentPage > 3 && currentPage < total - 2) pages.push(currentPage);
    if (currentPage < total - 3) pages.push("...");
    pages.push(total - 1, total);
  }

  pagination.innerHTML = [...new Set(pages)]
    .map((p) =>
      p === "..."
        ? `<button class="page-btn dots">...</button>`
        : `<button class="page-btn ${p === currentPage ? "active" : ""}" data-page="${p}">${p}</button>`,
    )
    .join("");

  pagination
    .querySelectorAll<HTMLButtonElement>("[data-page]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPage = Number(btn.dataset.page);
        renderGrid();
        renderPagination();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
}

// Sidebar filter
sidebarList.addEventListener("click", (e) => {
  const item = (e.target as HTMLElement).closest<HTMLElement>(".sidebar-item");
  if (!item) return;
  sidebarList
    .querySelectorAll(".sidebar-item")
    .forEach((i) => i.classList.remove("active"));
  item.classList.add("active");
  activeCategory = (item.dataset.cat ?? "all") as ProductCategory | "all";
  applyFilters();
});

// Price filter
priceFilter.addEventListener("change", () => applyFilters());

init();

function filterByPriceRange(products: Product[], range: string): Product[] {
  if (!range) return products;

  if (range === "1000000+") {
    return products.filter((p) => p.price > 1000000);
  }

  const [min = NaN, max = NaN] = range.split("-").map(Number);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return products;

  return products.filter((p) => p.price >= min && p.price <= max);
}
