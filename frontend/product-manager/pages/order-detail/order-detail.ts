import { getOrderById, updateOrderStatus } from "../../../shared/ts/api.js";
import { OrderDetail } from "../../../shared/ts/types.js";
import {
  formatCurrency,
  formatDate,
  getParam,
} from "../../../shared/ts/utils.js";

// ---- DOM ----
const mainContent = document.getElementById("main-content")!;
const headerOrderId = document.getElementById("header-order-id")!;
const modal = document.getElementById("confirm-modal")!;
const confirmTitle = document.getElementById("confirm-title")!;
const confirmMsg = document.getElementById("confirm-message")!;
const confirmOk = document.getElementById(
  "confirm-ok-btn",
) as HTMLButtonElement;
const confirmCancel = document.getElementById("confirm-cancel-btn")!;
const modalClose = document.getElementById("modal-close-btn")!;
const toastContainer = document.getElementById("toast-container")!;

let currentOrder: OrderDetail | null = null;

// ---- Init ----
async function init() {
  const id = getParam("id");
  if (!id) {
    showError("No order ID provided.");
    return;
  }

  headerOrderId.textContent = `Order ID: ${id}`;

  try {
    currentOrder = await getOrderById(id);
    if (!currentOrder) throw new Error("Order not found");
    render(currentOrder);
  } catch (e: any) {
    showError(e.message ?? "Failed to load order");
  }
}

// ---- Render ----
function render(order: OrderDetail) {
  const statusClass = order.status.toLowerCase();
  const statusIcon =
    order.status === "Approved"
      ? "check_circle"
      : order.status === "Rejected"
        ? "cancel"
        : "schedule";

  const categoryIconClass = (cat: string) => {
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
  };
  const categoryIcon = (cat: string) => {
    switch (cat) {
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
  };

  const itemsHtml = order.items
    .map(
      (item) => `
    <tr>
      <td>
        <span class="od-product-icon ${categoryIconClass(item.category)}">
          <span class="material-icons">${categoryIcon(item.category)}</span>
        </span>
        <span class="od-item-name">${item.productName}</span>
      </td>
      <td><span class="badge badge-${item.category.toLowerCase()}">${item.category}</span></td>
      <td class="right">${formatCurrency(item.unitPrice)}</td>
      <td class="right">${item.quantity}</td>
      <td class="right od-item-total">${formatCurrency(item.unitPrice * item.quantity)}</td>
    </tr>`,
    )
    .join("");

  // Action buttons based on status
  let actionHtml = "";
  if (order.status === "Pending") {
    actionHtml = `
      <div class="od-action-btns">
        <button class="btn btn-primary" id="approve-btn">
          <span class="material-icons">check_circle</span> Approve Order
        </button>
        <button class="btn btn-danger" id="reject-btn">
          <span class="material-icons">cancel</span> Reject Order
        </button>
      </div>`;
  } else if (order.status === "Approved") {
    actionHtml = `<div class="od-approved-note"><span class="material-icons" style="font-size:16px;vertical-align:middle">check_circle</span> This order has been approved.</div>`;
  } else {
    actionHtml = `<div class="od-rejected-note"><span class="material-icons" style="font-size:16px;vertical-align:middle">cancel</span> This order has been rejected.</div>`;
  }

  mainContent.innerHTML = `
    <div class="od-layout">
      <!-- Left column -->
      <div class="od-left">

        <!-- Customer info -->
        <div class="od-card">
          <div class="od-card-header">
            <span class="material-icons">person</span>
            <span class="od-card-title">Customer Information</span>
          </div>
          <div class="od-card-body">
            <div class="od-info-grid">
              <span class="od-info-label">Customer Name</span>
              <span class="od-info-value">${order.customerName}</span>
              <span class="od-info-label">Phone</span>
              <span class="od-info-value">${order.customerPhone}</span>
              <span class="od-info-label">Email</span>
              <span class="od-info-value">${order.customerEmail}</span>
              <span class="od-info-label">Delivery Address</span>
              <span class="od-info-value">${order.deliveryAddress}</span>
              <span class="od-info-label">Order Date</span>
              <span class="od-info-value">${formatDate(order.orderDate)}</span>
            </div>
          </div>
        </div>

        <!-- Order items -->
        <div class="od-card">
          <div class="od-card-header">
            <span class="material-icons">shopping_bag</span>
            <span class="od-card-title">Order Items (${order.items.length})</span>
          </div>
          <table class="od-items-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th class="right">Unit Price</th>
                <th class="right">Qty</th>
                <th class="right">Total</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
          </table>
        </div>

      </div>

      <!-- Right column -->
      <div class="od-right">

        <!-- Status card -->
        <div class="od-status-card">
          <div class="od-status-title">Order Status</div>
          <div class="od-status-badge ${statusClass}" id="status-badge">
            <span class="material-icons">${statusIcon}</span>
            ${order.status}
          </div>
          ${actionHtml}
        </div>

        <!-- Price summary card -->
        <div class="od-card">
          <div class="od-card-header">
            <span class="material-icons">receipt</span>
            <span class="od-card-title">Order Summary</span>
          </div>
          <div class="od-card-body">
            <div class="od-summary-row">
              <span class="od-summary-label">Subtotal</span>
              <span class="od-summary-value">${formatCurrency(order.subtotal)}</span>
            </div>
            <div class="od-summary-row">
              <span class="od-summary-label">Shipping Fee</span>
              <span class="od-summary-value">${formatCurrency(order.shippingFee)}</span>
            </div>
            <div class="od-summary-row">
              <span class="od-summary-label">VAT (10%)</span>
              <span class="od-summary-value">${formatCurrency(order.vat)}</span>
            </div>
            <div class="od-summary-total">
              <span>Total</span>
              <span class="od-summary-total-val">${formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>`;

  // Bind action buttons
  if (order.status === "Pending") {
    document.getElementById("approve-btn")?.addEventListener("click", () => {
      openConfirm(
        "Approve Order",
        `Approve order ${order.id} for ${order.customerName}?`,
        "btn-primary",
        () => handleStatusChange("Approved"),
      );
    });
    document.getElementById("reject-btn")?.addEventListener("click", () => {
      openConfirm(
        "Reject Order",
        `Reject order ${order.id} for ${order.customerName}? This cannot be undone.`,
        "btn-danger",
        () => handleStatusChange("Rejected"),
      );
    });
  }
}

// ---- Status change ----
async function handleStatusChange(status: "Approved" | "Rejected") {
  if (!currentOrder) return;
  closeModal();
  try {
    await updateOrderStatus(currentOrder.id, status);
    currentOrder = { ...currentOrder, status };
    render(currentOrder);
    showToast(
      `Order ${status === "Approved" ? "approved" : "rejected"} successfully`,
      status === "Approved" ? "success" : "warning",
    );
  } catch {
    showToast("Failed to update order status", "error");
  }
}

// ---- Confirm modal ----
let pendingAction: (() => void) | null = null;

function openConfirm(
  title: string,
  message: string,
  btnClass: string,
  action: () => void,
) {
  confirmTitle.textContent = title;
  confirmMsg.textContent = message;
  confirmOk.className = `btn ${btnClass}`;
  confirmOk.textContent = title;
  pendingAction = action;
  modal.classList.add("open");
}
function closeModal() {
  modal.classList.remove("open");
  pendingAction = null;
}

confirmOk.addEventListener("click", () => {
  pendingAction?.();
});
confirmCancel.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if ((e.target as HTMLElement) === modal) closeModal();
});

// ---- Error state ----
function showError(msg: string) {
  mainContent.innerHTML = `<div class="od-loading">${msg}</div>`;
}

// ---- Toast ----
function showToast(
  message: string,
  type: "success" | "error" | "warning" = "success",
) {
  const icons = { success: "check_circle", error: "error", warning: "info" };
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
