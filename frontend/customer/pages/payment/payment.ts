import { getCartTotals, clearCart } from "../../services/cart.service.js";
import { formatCurrency } from "../../../shared/ts/utils.js";

const totals = getCartTotals();
const totalFmt = formatCurrency(totals.total);

// Set amounts
document.getElementById("vqr-amount")!.textContent = totalFmt;
document.getElementById("pp-amount")!.textContent = totalFmt;
document.getElementById("pay-btn-amount")!.textContent = totalFmt;
document.getElementById("qr-amount")!.textContent = `Số tiền: ${totalFmt}`;

// ---- Tab switching ----
document.querySelectorAll<HTMLButtonElement>(".payment-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".payment-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.dataset.tab!;
    document
      .getElementById("panel-vietqr")!
      .classList.toggle("hidden", target !== "vietqr");
    document
      .getElementById("panel-paypal")!
      .classList.toggle("hidden", target !== "paypal");
  });
});

// ---- Card number formatting ----
const cardInput = document.getElementById("pp-card") as HTMLInputElement;
cardInput.addEventListener("input", () => {
  const digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
  cardInput.value = digits.replace(/(.{4})/g, "$1 ").trim();
});

// ---- Expiry formatting ----
const expiryInput = document.getElementById("pp-expiry") as HTMLInputElement;
expiryInput.addEventListener("input", () => {
  const digits = expiryInput.value.replace(/\D/g, "").slice(0, 4);
  expiryInput.value =
    digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
});

// ---- Validation ----
function showError(id: string, show: boolean) {
  const err = document.getElementById(id)!;
  err.classList.toggle("visible", show);
  const inp = err.previousElementSibling as HTMLElement;
  inp?.classList.toggle("error", show);
}

function validatePayPal(): boolean {
  const card = cardInput.value.replace(/\s/g, "");
  const name = (
    document.getElementById("pp-name") as HTMLInputElement
  ).value.trim();
  const expiry = expiryInput.value;
  const cvv = (
    document.getElementById("pp-cvv") as HTMLInputElement
  ).value.trim();

  const cardOk = /^\d{16}$/.test(card);
  const nameOk = name !== "";
  const expiryOk = /^\d{2}\/\d{2}$/.test(expiry);
  const cvvOk = /^\d{3,4}$/.test(cvv);

  showError("err-card", !cardOk);
  showError("err-cname", !nameOk);
  showError("err-expiry", !expiryOk);
  showError("err-cvv", !cvvOk);

  return cardOk && nameOk && expiryOk && cvvOk;
}

// ---- Pay button ----
document.getElementById("pay-btn")!.addEventListener("click", () => {
  if (!validatePayPal()) return;

  const btn = document.getElementById("pay-btn") as HTMLButtonElement;
  btn.disabled = true;
  btn.textContent = "Processing...";

  setTimeout(() => {
    clearCart();
    showToast("Payment successful! Order placed.", "success");
    setTimeout(() => {
      window.location.href = "../home/index.html";
    }, 2000);
  }, 1500);
});

// ---- Toast ----
function showToast(message: string, type: "success" | "error" = "success") {
  const container = document.getElementById("toast-container")!;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="material-icons">${type === "success" ? "check_circle" : "error"}</span>${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
