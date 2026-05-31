import { getProducts, deleteProduct } from "../../../shared/ts/api.js";
import { Product, ProductCategory } from "../../../shared/ts/types.js";
import { formatCurrency, getStockDisplay } from "../../../shared/ts/utils.js";

// ---- State ----
let allProducts: Product[] = [];
let activeFilter: string = "all";

// ---- DOM ----
const tbody = document.getElementById("product-tbody")!;
const tableFooter = document.getElementById("table-footer")!;
const filterGroup = document.getElementById("filter-group")!;
const modal = document.getElementById("confirm-modal")!;
const confirmMsg = document.getElementById("confirm-message")!;
const confirmOk = document.getElementById("confirm-ok-btn")!;
const confirmCancel = document.getElementById("confirm-cancel-btn")!;
const modalClose = document.getElementById("modal-close-btn")!;
const toastContainer = document.getElementById("toast-container")!;

// ---- Init ----
async function init() {
  try {
    allProducts = await getProducts();
    updateFilterCounts();
    renderTable(allProducts);
  } catch (e) {
    showToast("Failed to load products", "error");
  }
}

// ---- Filter counts ----
function updateFilterCounts() {
  const counts: Record<string, number> = {
    all: allProducts.length,
    Book: 0,
    CD: 0,
    DVD: 0,
    Newspaper: 0,
  };
  allProducts.forEach((p) => {
    const cur = counts[p.category];
    if (cur !== undefined) counts[p.category] = cur + 1;
  });
  filterGroup
    .querySelectorAll<HTMLButtonElement>(".filter-btn")
    .forEach((btn) => {
      const f = btn.dataset.filter!;
      const labels: Record<string, string> = {
        all: `All Products (${counts.all})`,
        Book: `Books (${counts.Book})`,
        CD: `CDs (${counts.CD})`,
        DVD: `DVDs (${counts.DVD})`,
        Newspaper: `Newspapers (${counts.Newspaper})`,
      };
      btn.textContent = labels[f] ?? btn.textContent;
    });
}

// ---- Render table ----
function renderTable(products: Product[]) {
  if (products.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="table-loading">No products found.</td></tr>`;
    tableFooter.textContent = "Showing 0 product(s)";
    return;
  }

  tbody.innerHTML = products
    .map((p) => {
      const stock = getStockDisplay(p.stock);
      return `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td class="center"><span class="badge badge-${p.category.toLowerCase()}">${p.category}</span></td>
        <td>${p.creator}</td>
        <td class="center">${formatCurrency(p.price)}</td>
        <td class="center"><span class="${stock.cssClass}">${stock.text}</span></td>
        <td class="center">
          <div class="action-btns">
            <button class="btn btn-warning btn-sm" onclick="goUpdate('${p.id}')">
              <span class="material-icons">edit</span> Update
            </button>
            <button class="btn btn-danger btn-sm" onclick="askDelete('${p.id}', '${p.name.replace(/'/g, "\\'")}')">
              <span class="material-icons">delete</span> Delete
            </button>
          </div>
        </td>
      </tr>`;
    })
    .join("");

  tableFooter.textContent = `Showing ${products.length} product(s)`;
}

// ---- Filter logic ----
filterGroup.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
    ".filter-btn",
  );
  if (!btn) return;
  filterGroup
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter!;
  const filtered =
    activeFilter === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === activeFilter);
  renderTable(filtered);
});

// ---- Navigate to update ----
(window as any).goUpdate = (id: string) => {
  window.location.href = `../update-product/index.html?id=${id}`;
};

// ---- Delete flow ----
let pendingDeleteId: string | null = null;

(window as any).askDelete = (id: string, name: string) => {
  pendingDeleteId = id;
  confirmMsg.textContent = `Are you sure you want to delete "${name}"? This action cannot be undone.`;
  modal.classList.add("open");
};

function closeModal() {
  modal.classList.remove("open");
  pendingDeleteId = null;
}

modalClose.addEventListener("click", closeModal);
confirmCancel.addEventListener("click", closeModal);

confirmOk.addEventListener("click", async () => {
  if (!pendingDeleteId) return;
  const id = pendingDeleteId;
  closeModal();
  try {
    await deleteProduct(id);
    allProducts = allProducts.filter((p) => p.id !== id);
    updateFilterCounts();
    const filtered =
      activeFilter === "all"
        ? allProducts
        : allProducts.filter((p) => p.category === activeFilter);
    renderTable(filtered);
    showToast("Product deleted successfully", "success");
  } catch {
    showToast("Failed to delete product", "error");
  }
});

// ---- Toast ----
function showToast(
  message: string,
  type: "success" | "error" | "warning" = "success",
) {
  const icons = { success: "check_circle", error: "error", warning: "warning" };
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="material-icons">${icons[type]}</span>${message}`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

init();
