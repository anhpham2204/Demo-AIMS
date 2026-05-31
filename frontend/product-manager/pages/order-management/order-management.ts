import { getOrders } from "../../../shared/ts/api.js";
import { Order, OrderStatus } from "../../../shared/ts/types.js";
import { formatCurrency, formatDate } from "../../../shared/ts/utils.js";

let allOrders: Order[] = [];
const tbody = document.getElementById("order-tbody")!;
const footer = document.getElementById("table-footer")!;
const filterGroup = document.getElementById("filter-group")!;

async function init() {
  allOrders = await getOrders();
  updateCounts();
  render(allOrders);
}

function updateCounts() {
  const c: Record<string, number> = {
    all: allOrders.length,
    Pending: 0,
    Approved: 0,
    Rejected: 0,
  };
  allOrders.forEach((o) => {
    const cur = c[o.status];
    if (cur !== undefined) c[o.status] = cur + 1;
  });
  filterGroup
    .querySelectorAll<HTMLButtonElement>(".filter-btn")
    .forEach((btn) => {
      const f = btn.dataset.filter!;
      const labels: Record<string, string> = {
        all: `All Orders (${c.all})`,
        Pending: `Pending (${c.Pending})`,
        Approved: `Approved (${c.Approved})`,
        Rejected: `Rejected (${c.Rejected})`,
      };
      btn.textContent = labels[f] ?? btn.textContent;
    });
}

function render(orders: Order[]) {
  if (!orders.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:32px;color:#888">No orders found.</td></tr>`;
    footer.textContent = "Showing 0 order(s)";
    return;
  }
  tbody.innerHTML = orders
    .map(
      (o) => `
    <tr>
      <td>${o.id}</td>
      <td>${o.customerName}</td>
      <td class="center">${formatDate(o.orderDate)}</td>
      <td class="center">${formatCurrency(o.totalAmount)}</td>
      <td class="center"><span class="badge badge-${o.status.toLowerCase()}">${o.status}</span></td>
      <td class="center">
        <button class="btn btn-primary btn-sm view-order-btn" data-id="${o.id}">
          <span class="material-icons">visibility</span> View
        </button>
      </td>
    </tr>`,
    )
    .join("");
  footer.textContent = `Showing ${orders.length} order(s)`;

  tbody.querySelectorAll<HTMLButtonElement>(".view-order-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (!id) return;
      window.location.href = `../order-detail/index.html?id=${encodeURIComponent(id)}`;
    });
  });
}

filterGroup.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
    ".filter-btn",
  );
  if (!btn) return;
  filterGroup
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter!;
  render(f === "all" ? allOrders : allOrders.filter((o) => o.status === f));
});

init();
