import { getCartCount } from "../services/cart.service.js";
/** Render navbar into #navbar-root, highlight activeLink */
export function renderNavbar(activeLink = "home") {
    const root = document.getElementById("navbar-root");
    if (!root)
        return;
    const count = getCartCount();
    root.innerHTML = `
    <nav class="c-navbar">
      <span class="c-navbar-title"><span class="logo-ai">AI</span><span class="logo-ms">MS</span></span>
      <div class="c-navbar-right">
        <a class="c-nav-link ${activeLink === "home" ? "active" : ""}" href="../home/index.html">Home</a>
        <div class="c-search-bar">
          <input class="c-search-input" id="search-input" type="text" placeholder="Search products..." />
          <button class="c-search-btn" id="search-btn">
            <span class="material-icons">search</span>
          </button>
        </div>
        <button class="c-cart-btn" id="cart-btn" onclick="window.location.href='../cart/index.html'">
          <span class="material-icons">shopping_cart</span>
          <span class="c-cart-badge ${count === 0 ? "hidden" : ""}" id="cart-badge">${count}</span>
        </button>
        <button class="c-btn-signin">Sign In</button>
        <button class="c-btn-signup">Sign Up</button>
      </div>
    </nav>`;
    // Search handler
    const searchBtn = document.getElementById("search-btn");
    const searchInput = document.getElementById("search-input");
    const doSearch = () => {
        const q = searchInput.value.trim();
        if (q)
            window.location.href = `../home/index.html?search=${encodeURIComponent(q)}`;
    };
    searchBtn?.addEventListener("click", doSearch);
    searchInput?.addEventListener("keydown", (e) => {
        if (e.key === "Enter")
            doSearch();
    });
}
/** Update cart badge count */
export function updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    if (!badge)
        return;
    const count = getCartCount();
    badge.textContent = String(count);
    badge.classList.toggle("hidden", count === 0);
}
/** Render help popup into #help-root */
export function renderHelpPopup() {
    const root = document.getElementById("help-root");
    if (!root)
        return;
    root.innerHTML = `
    <div class="help-overlay" id="help-overlay">
      <div class="help-modal">
        <div class="help-modal-header">
          <span class="help-modal-title">Help &amp; User Manual</span>
          <button class="help-close-btn" id="help-close">
            <span class="material-icons">close</span>
          </button>
        </div>
        <div class="help-modal-body">
          <p>Welcome to AIMS Help Center. This manual covers:</p>
          <p>
            &bull; Browsing products by category<br/>
            &bull; Using the search and price filter<br/>
            &bull; Adding items to your cart<br/>
            &bull; Placing and tracking your order
          </p>
          <p>For further assistance, contact <a href="mailto:support@aims.vn">support@aims.vn</a></p>
        </div>
      </div>
    </div>`;
    document.getElementById("help-close")?.addEventListener("click", closeHelp);
    document.getElementById("help-overlay")?.addEventListener("click", (e) => {
        if (e.target.id === "help-overlay")
            closeHelp();
    });
}
export function openHelp() {
    document.getElementById("help-overlay")?.classList.add("open");
}
export function closeHelp() {
    document.getElementById("help-overlay")?.classList.remove("open");
}
//# sourceMappingURL=navbar.js.map