import { renderNavbar, updateCartBadge } from "../../components/navbar.js";
import { getProductById, getCategoryIcon, } from "../../services/product.service.js";
import { addToCart } from "../../services/cart.service.js";
import { formatCurrency, getParam, getStockDisplay, } from "../../../shared/ts/utils.js";
const layout = document.getElementById("detail-layout");
const actionBar = document.getElementById("action-bar");
const addedModal = document.getElementById("added-modal");
async function init() {
    renderNavbar("home");
    const id = getParam("id");
    if (!id) {
        layout.innerHTML = '<div class="detail-loading">Product not found.</div>';
        return;
    }
    const product = await getProductById(id);
    if (!product) {
        layout.innerHTML = '<div class="detail-loading">Product not found.</div>';
        return;
    }
    // Breadcrumb
    const bcCat = document.getElementById("bc-category");
    const bcProd = document.getElementById("bc-product");
    bcCat.textContent = product.category + "s";
    bcProd.textContent = product.name;
    // Stock
    const stockInfo = getStockDisplay(product.stock);
    const stockClass = product.stock === 0
        ? "stock-none"
        : product.stock <= 10
            ? "stock-warn"
            : "stock-ok";
    const stockIcon = product.stock === 0 ? "remove_circle" : "check_circle";
    layout.innerHTML = `
    <div class="detail-gallery">
      <div class="detail-main-img">
        <span class="material-icons">${getCategoryIcon(product.category)}</span>
      </div>
      <div class="detail-thumbs">
        ${[0, 1, 2, 3]
        .map((i) => `
          <div class="detail-thumb ${i === 0 ? "active" : ""}">
            <span class="material-icons">${i === 0 ? getCategoryIcon(product.category) : "image"}</span>
          </div>`)
        .join("")}
      </div>
    </div>

    <div class="detail-info">
      <h1 class="detail-title">${product.name}</h1>
      <p class="detail-meta"><strong>${product.creator}</strong> &nbsp;—&nbsp; Published: 01/01/2020</p>

      <div class="detail-stars">
        ${[1, 2, 3, 4, 5].map((i) => `<span class="material-icons star ${i <= 4 ? "" : "empty"}">star</span>`).join("")}
        <span class="detail-rating-text">4.0 (128 reviews)</span>
      </div>

      <div class="detail-info-cards">
        <div class="detail-info-card">
          <div class="detail-info-card-label">Stock</div>
          <div class="detail-info-card-value ${stockClass}">
            <span class="material-icons">${stockIcon}</span>
            ${stockInfo.text === String(product.stock) ? product.stock + " units available" : stockInfo.text}
          </div>
        </div>
        <div class="detail-info-card">
          <div class="detail-info-card-label">Availability</div>
          <div class="detail-info-card-value avail-ok">
  <span class="material-icons" style="font-size:8px; margin-right: 4px;">circle</span>
  Active — For Sale
          </div>
        </div>
      </div>

      <div class="detail-price-box">
        <span class="detail-price-label">Price:</span>
        <span class="detail-price-value">${formatCurrency(product.price)}</span>
      </div>

      <hr class="detail-divider" />

      <div class="detail-desc-title">Description</div>
      <p class="detail-desc-body">${product.description ?? "No description available."}</p>
      <div class="detail-attributes">
  <span><strong>Category:</strong> ${product.category}</span>
  <span><strong>Language:</strong> English</span>
  ${product.category === "Book" ? "<span><strong>Pages:</strong> 300</span>" : ""}
</div>

      <div class="detail-qty-row">
        <span class="detail-qty-label">Quantity:</span>
        <button class="qty-btn" id="qty-minus">−</button>
        <input type="number" class="qty-input" id="qty-input" value="1" min="1" max="${product.stock}" />
        <button class="qty-btn" id="qty-plus">+</button>
      </div>
    </div>`;
    // Quantity controls
    const qtyInput = document.getElementById("qty-input");
    document.getElementById("qty-minus")?.addEventListener("click", () => {
        const v = Math.max(1, Number(qtyInput.value) - 1);
        qtyInput.value = String(v);
    });
    document.getElementById("qty-plus")?.addEventListener("click", () => {
        const v = Math.min(product.stock, Number(qtyInput.value) + 1);
        qtyInput.value = String(v);
    });
    // Show action bar
    actionBar.style.display = "flex";
    // Add to cart
    document.getElementById("add-cart-btn")?.addEventListener("click", () => {
        const qty = Number(qtyInput.value);
        addToCart(product, qty);
        updateCartBadge();
        // Show popup
        const addedRow = document.getElementById("added-product-row");
        addedRow.innerHTML = `
      <div class="added-product-icon">
        <span class="material-icons">${getCategoryIcon(product.category)}</span>
      </div>
      <div class="added-product-info">
        <div class="added-product-name">${product.name}</div>
        <div class="added-product-qty">Qty: ${qty}</div>
      </div>
      <div class="added-product-price">${formatCurrency(product.price * qty)}</div>`;
        addedModal.classList.add("open");
    });
    // Close added modal
    document.getElementById("added-close")?.addEventListener("click", closeAdded);
    document
        .getElementById("continue-btn")
        ?.addEventListener("click", closeAdded);
    addedModal.addEventListener("click", (e) => {
        if (e.target === addedModal)
            closeAdded();
    });
}
function closeAdded() {
    addedModal.classList.remove("open");
}
init();
//# sourceMappingURL=product-detail.js.map