import { createProduct } from "../../../shared/ts/api.js";
import { getCreatorLabel } from "../../../shared/ts/utils.js";
// ---- DOM ----
const fieldName = document.getElementById("field-name");
const fieldCategory = document.getElementById("field-category");
const fieldCreator = document.getElementById("field-creator");
const fieldPrice = document.getElementById("field-price");
const fieldStock = document.getElementById("field-stock");
const fieldDesc = document.getElementById("field-desc");
const creatorLabel = document.getElementById("creator-label");
const createBtn = document.getElementById("create-btn");
const toastContainer = document.getElementById("toast-container");
// ---- Dynamic creator label ----
fieldCategory.addEventListener("change", () => {
    const label = getCreatorLabel(fieldCategory.value);
    creatorLabel.innerHTML = `${label} <span class="required">*</span>`;
    fieldCreator.placeholder = `Enter ${label.toLowerCase()}`;
});
// ---- Validation ----
function showError(id, show) {
    const el = document.getElementById(id);
    el.classList.toggle("visible", show);
    const input = el.previousElementSibling;
    input?.classList.toggle("error", show);
}
function validate() {
    let valid = true;
    const nameOk = fieldName.value.trim() !== "";
    showError("err-name", !nameOk);
    if (!nameOk)
        valid = false;
    const creatorOk = fieldCreator.value.trim() !== "";
    showError("err-creator", !creatorOk);
    if (!creatorOk)
        valid = false;
    const priceOk = Number(fieldPrice.value) > 0;
    showError("err-price", !priceOk);
    if (!priceOk)
        valid = false;
    const stockOk = Number(fieldStock.value) >= 0;
    showError("err-stock", !stockOk);
    if (!stockOk)
        valid = false;
    return valid;
}
// ---- Submit ----
createBtn.addEventListener("click", async () => {
    if (!validate())
        return;
    createBtn.disabled = true;
    createBtn.innerHTML =
        '<span class="material-icons">hourglass_empty</span> Creating...';
    try {
        await createProduct({
            name: fieldName.value.trim(),
            category: fieldCategory.value,
            creator: fieldCreator.value.trim(),
            price: Number(fieldPrice.value),
            stock: Number(fieldStock.value),
            ...(fieldDesc.value.trim()
                ? { description: fieldDesc.value.trim() }
                : {}),
        });
        showToast("Product created successfully!", "success");
        setTimeout(() => {
            window.location.href = "../product-management/index.html";
        }, 1200);
    }
    catch (e) {
        showToast(e.message ?? "Failed to create product", "error");
        createBtn.disabled = false;
        createBtn.innerHTML =
            '<span class="material-icons">add_circle</span> Create';
    }
});
// ---- Toast ----
function showToast(message, type = "success") {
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
//# sourceMappingURL=create-product.js.map