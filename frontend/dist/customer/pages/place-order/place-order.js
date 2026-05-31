import { getCartTotals } from "../../services/cart.service.js";
import { formatCurrency } from "../../../shared/ts/utils.js";
import { isValidEmail, isValidPhone } from "../../../shared/ts/utils.js";
// Populate price summary
const totals = getCartTotals();
document.getElementById("po-subtotal").textContent = formatCurrency(totals.subtotal);
document.getElementById("po-vat").textContent = formatCurrency(totals.vat);
document.getElementById("po-total").textContent = formatCurrency(totals.total);
// Fields
const fields = {
    name: document.getElementById("f-name"),
    phone: document.getElementById("f-phone"),
    email: document.getElementById("f-email"),
    province: document.getElementById("f-province"),
    ward: document.getElementById("f-ward"),
    address: document.getElementById("f-address"),
};
function showError(key, show) {
    const err = document.getElementById(`err-${key}`);
    const inp = fields[key];
    err.classList.toggle("visible", show);
    inp.classList.toggle("error", show);
}
function validate() {
    let ok = true;
    const v = (k) => fields[k]?.value.trim() ?? "";
    const checks = {
        name: v("name") !== "",
        phone: isValidPhone(v("phone")),
        email: isValidEmail(v("email")),
        province: v("province") !== "",
        ward: v("ward") !== "",
        address: v("address") !== "",
    };
    for (const [key, valid] of Object.entries(checks)) {
        showError(key, !valid);
        if (!valid)
            ok = false;
    }
    return ok;
}
// Clear error on input
Object.entries(fields).forEach(([key, input]) => {
    input.addEventListener("input", () => showError(key, false));
});
// Save delivery info to sessionStorage and navigate
document.getElementById("place-btn").addEventListener("click", () => {
    if (!validate())
        return;
    const delivery = {
        name: fields.name.value.trim(),
        phone: fields.phone.value.trim(),
        email: fields.email.value.trim(),
        province: fields.province.value.trim(),
        ward: fields.ward.value.trim(),
        address: fields.address.value.trim(),
    };
    sessionStorage.setItem("aims_delivery", JSON.stringify(delivery));
    window.location.href = "../payment/index.html";
});
//# sourceMappingURL=place-order.js.map