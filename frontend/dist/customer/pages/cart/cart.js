import { renderNavbar } from "../../components/navbar.js";
import { getCart, updateQuantity, removeFromCart, clearCart, getCartTotals, } from "../../services/cart.service.js";
import { formatCurrency } from "../../../shared/ts/utils.js";
import { getCategoryIcon } from "../../services/product.service.js";
const tbody = document.getElementById("cart-tbody");
const footer = document.getElementById("cart-footer");
const itemsLabel = document.getElementById("items-label");
const subtotalVal = document.getElementById("subtotal-val");
const vatVal = document.getElementById("vat-val");
const totalVal = document.getElementById("total-val");
const clearBtn = document.getElementById("clear-btn");
const placeBtn = document.getElementById("place-order-btn");
let cartError = null;
function iconClass(cat) {
    switch (cat) {
        case "Book":
            return "icon-book";
        case "CD":
            return "icon-cd";
        case "DVD":
            return "icon-dvd";
        case "Newspaper":
            return "icon-newspaper";
        default:
            return "icon-book";
    }
}
function getQuantityErrorMessage(stock) {
    return `Only ${stock} item(s) available in stock.`;
}
function render() {
    const cart = getCart();
    const totals = getCartTotals();
    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
    // Summary
    itemsLabel.textContent = `Items (${totalItems})`;
    subtotalVal.textContent = formatCurrency(totals.subtotal);
    vatVal.textContent = formatCurrency(totals.vat);
    totalVal.textContent = formatCurrency(totals.total);
    if (cart.length === 0) {
        tbody.innerHTML = `
      <tr><td colspan="5">
        <div class="cart-empty">
          <span class="material-icons">shopping_cart</span>
          Your cart is empty. <a href="../home/index.html" style="color:var(--color-primary)">Shop now</a>
        </div>
      </td></tr>`;
        footer.textContent = "Showing 0 item(s)";
        placeBtn.setAttribute("disabled", "true");
        return;
    }
    placeBtn.removeAttribute("disabled");
    tbody.innerHTML = cart
        .map((item) => `
    <tr data-id="${item.product.id}">
      <td>
        <div class="cart-product-icon ${iconClass(item.product.category)}">
          <span class="material-icons">${getCategoryIcon(item.product.category)}</span>
        </div>
      </td>
      <td>${item.product.name}</td>
      <td class="center">
        <div class="cart-qty-wrap">
          <div class="cart-qty">
            <button class="cart-qty-btn" data-action="minus" data-id="${item.product.id}">-</button>
            <input class="cart-qty-input" type="number" value="${item.quantity}" min="1" max="${item.product.stock}" data-id="${item.product.id}" />
            <button class="cart-qty-btn" data-action="plus" data-id="${item.product.id}">+</button>
          </div>
          ${cartError?.productId === item.product.id
        ? `<div class="cart-qty-error">${cartError.message}</div>`
        : ""}
        </div>
      </td>
      <td class="center">${formatCurrency(item.product.price)}</td>
      <td class="center">
        <span class="cart-total-cell">${formatCurrency(item.product.price * item.quantity)}</span>
        <button class="cart-delete-btn" data-id="${item.product.id}">
          <span class="material-icons">delete</span>
        </button>
      </td>
    </tr>`)
        .join("");
    footer.textContent = `Showing ${cart.length} item(s)`;
    // Qty events
    tbody.querySelectorAll("[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const row = cart.find((i) => i.product.id === id);
            if (!row)
                return;
            const delta = btn.dataset.action === "plus" ? 1 : -1;
            const nextQuantity = row.quantity + delta;
            if (delta > 0 && nextQuantity > row.product.stock) {
                cartError = {
                    productId: id,
                    message: getQuantityErrorMessage(row.product.stock),
                };
                render();
                return;
            }
            cartError = null;
            updateQuantity(id, nextQuantity);
            render();
        });
    });
    tbody
        .querySelectorAll(".cart-qty-input")
        .forEach((input) => {
        input.addEventListener("change", () => {
            const id = input.dataset.id;
            const row = cart.find((i) => i.product.id === id);
            if (!row)
                return;
            const parsedQuantity = Number(input.value);
            const requestedQuantity = Number.isFinite(parsedQuantity)
                ? parsedQuantity
                : 1;
            const nextQuantity = Math.max(1, Math.min(requestedQuantity, row.product.stock));
            cartError =
                requestedQuantity > row.product.stock
                    ? {
                        productId: id,
                        message: getQuantityErrorMessage(row.product.stock),
                    }
                    : null;
            updateQuantity(id, nextQuantity);
            render();
        });
    });
    tbody
        .querySelectorAll(".cart-delete-btn")
        .forEach((btn) => {
        btn.addEventListener("click", () => {
            cartError = null;
            removeFromCart(btn.dataset.id);
            render();
        });
    });
}
clearBtn.addEventListener("click", () => {
    if (confirm("Clear all items from cart?")) {
        cartError = null;
        clearCart();
        render();
    }
});
placeBtn.addEventListener("click", () => {
    window.location.href = "../place-order/index.html";
});
renderNavbar("home");
render();
//# sourceMappingURL=cart.js.map