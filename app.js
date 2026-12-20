const tabCatalog = document.getElementById("tab-catalog");
const tabAuth = document.getElementById("tab-auth");
const viewCatalog = document.getElementById("view-catalog");
const viewAuth = document.getElementById("view-auth");
const catalogGrid = document.getElementById("catalog-grid");
const catalogCount = document.getElementById("catalog-count");
const authForm = document.getElementById("auth-form");
const authStatus = document.getElementById("auth-status");

function switchTab(active) {
  const isCatalog = active === "catalog";
  tabCatalog.classList.toggle("active", isCatalog);
  viewCatalog.classList.toggle("active", isCatalog);
  tabAuth.classList.toggle("active", !isCatalog);
  viewAuth.classList.toggle("active", !isCatalog);
}

tabCatalog.addEventListener("click", () => switchTab("catalog"));
tabAuth.addEventListener("click", () => switchTab("auth"));

function renderCatalog() {
  if (catalogCount) {
    catalogCount.textContent = `${printers.length} позиций`;
  }

  catalogGrid.innerHTML = printers
    .map(
      (p) => `
      <article class="card">
        <div class="card-media">
          <img src="${p.image}" alt="${p.model}" />
        </div>
        <div class="card-body">
          <div class="card-title">${p.model}</div>
          <div class="card-meta">Бренд: ${p.brand}</div>
          <div class="card-meta">Год выпуска: ${p.year}</div>
          <div class="card-price">${p.price.toLocaleString("ru-RU")} ₽</div>
        </div>
      </article>
    `
    )
    .join("");
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  authStatus.textContent =
    "Окно справочное: реальная авторизация на сайте не выполняется.";
});

renderCatalog();