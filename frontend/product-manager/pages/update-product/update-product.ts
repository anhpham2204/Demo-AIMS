import {
  getProductById,
  updateProduct,
  deleteProduct,
} from "../../../shared/ts/api.js";
import { ProductCategory } from "../../../shared/ts/types.js";
import { getCreatorLabel, getParam } from "../../../shared/ts/utils.js";

// ---- DOM ----
const fieldName = document.getElementById("field-name") as HTMLInputElement;
const fieldCategory = document.getElementById(
  "field-category",
) as HTMLSelectElement;
const fieldCreator = document.getElementById(
  "field-creator",
) as HTMLInputElement;
const fieldPrice = document.getElementById("field-price") as HTMLInputElement;
const fieldStock = document.getElementById("field-stock") as HTMLInputElement;
const fieldDesc = document.getElementById("field-desc") as HTMLTextAreaElement;
const creatorLabel = document.getElementById("creator-label")!;
const updateBtn = document.getElementById("update-btn") as HTMLButtonElement;
const deleteBtn = document.getElementById("delete-btn") as HTMLButtonElement;
const headerSubtitle = document.getElementById("header-product-id")!;
const modal = document.getElementById("confirm-modal")!;
const confirmMsg = document.getElementById("confirm-message")!;
const confirmOk = document.getElementById("confirm-ok-btn")!;
const confirmCancel = document.getElementById("confirm-cancel-btn")!;
const modalClose = document.getElementById("modal-close-btn")!;
const toastContainer = document.getElementById("toast-container")!;

const productId = getParam("id");

// ---- Load product ----
async function init() {
  if (!productId) {
    showToast("No product ID provided", "error");
    setTimeout(() => history.back(), 1500);
    return;
  }

  headerSubtitle.textContent = `Product ID: ${productId}`;

  try {
    const product = await getProductById(productId);
    if (!product) throw new Error("Product not found");

    fieldName.value = product.name;
    fieldCategory.value = product.category;
    fieldCreator.value = product.creator;
    fieldPrice.value = String(product.price);
    fieldStock.value = String(product.stock);
    fieldDesc.value = product.description ?? "";

    updateCreatorLabel(product.category);
  } catch (e: any) {
    showToast(e.message ?? "Failed to load product", "error");
    setTimeout(() => history.back(), 1500);
  }
}

// ---- Dynamic creator label ----
function updateCreatorLabel(category: string) {
  const label = getCreatorLabel(category);
  creatorLabel.innerHTML = `${label} <span class="required">*</span>`;
  fieldCreator.placeholder = `Enter ${label.toLowerCase()}`;
}
fieldCategory.addEventListener("change", () =>
  updateCreatorLabel(fieldCategory.value),
);

// ---- Validation ----
function showError(id: string, show: boolean) {
  const el = document.getElementById(id)!;
  el.classList.toggle("visible", show);
  const input = el.previousElementSibling as HTMLElement;
  input?.classList.toggle("error", show);
}

function validate(): boolean {
  let valid = true;
  const nameOk = fieldName.value.trim() !== "";
  const creatorOk = fieldCreator.value.trim() !== "";
  const priceOk = Number(fieldPrice.value) > 0;
  const stockOk = Number(fieldStock.value) >= 0;
  showError("err-name", !nameOk);
  showError("err-creator", !creatorOk);
  showError("err-price", !priceOk);
  showError("err-stock", !stockOk);
  if (!nameOk || !creatorOk || !priceOk || !stockOk) valid = false;
  return valid;
}

// ---- Update ----
updateBtn.addEventListener("click", async () => {
  if (!validate() || !productId) return;

  updateBtn.disabled = true;
  updateBtn.innerHTML =
    '<span class="material-icons">hourglass_empty</span> Saving...';

  try {
    await updateProduct(productId, {
      name: fieldName.value.trim(),
      category: fieldCategory.value as ProductCategory,
      creator: fieldCreator.value.trim(),
      price: Number(fieldPrice.value),
      stock: Number(fieldStock.value),
      description: fieldDesc.value.trim() || undefined,
    });
    showToast("Product updated successfully!", "success");
    setTimeout(() => {
      window.location.href = "../product-management/index.html";
    }, 1200);
  } catch (e: any) {
    showToast(e.message ?? "Failed to update product", "error");
    updateBtn.disabled = false;
    updateBtn.innerHTML = '<span class="material-icons">save</span> Update';
  }
});

// ---- Delete flow ----
deleteBtn.addEventListener("click", () => {
  confirmMsg.textContent = `Are you sure you want to delete "${fieldName.value}"? This action cannot be undone.`;
  modal.classList.add("open");
});

function closeModal() {
  modal.classList.remove("open");
}
modalClose.addEventListener("click", closeModal);
confirmCancel.addEventListener("click", closeModal);

confirmOk.addEventListener("click", async () => {
  if (!productId) return;
  closeModal();
  try {
    await deleteProduct(productId);
    showToast("Product deleted successfully", "success");
    setTimeout(() => {
      window.location.href = "../product-management/index.html";
    }, 1200);
  } catch {
    showToast("Failed to delete product", "error");
  }
});

// ---- Toast ----
function showToast(message: string, type: "success" | "error" = "success") {
  const icons = { success: "check_circle", error: "error" };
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
