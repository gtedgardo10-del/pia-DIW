const PRODUCTS = [
  {
    id: 1,
    name: "Daltónico (Vinilo)",
    category: "vinilos",
    price: 650,
    icon: "bi-vinyl-fill",
    desc: 'Edición en vinilo de 180g con clásicos como "Visita" y "Dulce Soledad".',
  },
  {
    id: 2,
    name: "Huéspedes del Orbe (Vinilo)",
    category: "vinilos",
    price: 680,
    icon: "bi-vinyl",
    desc: "Álbum de estudio en formato analógico con arte desplegable.",
  },
  {
    id: 3,
    name: "Proaño (CD)",
    category: "cds",
    price: 240,
    icon: "bi-disc-fill",
    desc: 'Disco compacto original con "Hematófago" y "Sábado Perpetuo".',
  },
  {
    id: 4,
    name: "Imperfecto Extraño (CD)",
    category: "cds",
    price: 250,
    icon: "bi-disc",
    desc: "Incluye libreto con letras y fotografía de la banda.",
  },
  {
    id: 5,
    name: "Próximos Prójimos (Edición Especial)",
    category: "ediciones",
    price: 850,
    icon: "bi-stars",
    desc: "Boxset conmemorativo con vinilo de color y póster exclusivo.",
  },
  {
    id: 6,
    name: "Noches de Salón (Edición Especial)",
    category: "ediciones",
    price: 920,
    icon: "bi-music-note-list",
    desc: "Sesión acústica en vivo en formato doble vinilo + CD.",
  },
];

const productGrid = document.getElementById("productGrid");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const toastEl = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");
const visitCounter = document.getElementById("visitCounter");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");
const themeToggle = document.getElementById("themeToggle");

const cartToast = new bootstrap.Toast(toastEl, { delay: 2200 });
let cart = [],
  activeCategory = "todos",
  searchQuery = "";

function renderProducts() {
  const q = searchQuery.toLowerCase();
  const filtered = PRODUCTS.filter(
    (p) =>
      (activeCategory === "todos" || p.category === activeCategory) &&
      p.name.toLowerCase().includes(q),
  );
  emptyMessage.classList.toggle("d-none", filtered.length > 0);
  productGrid.innerHTML = filtered
    .map(
      (p) => `
    <article class="product-card">
      <div>
        <div class="product-thumb"><i class="bi ${p.icon}"></i></div>
        <div class="p-3">
          <span class="badge badge-earth text-capitalize mb-2">${p.category}</span>
          <h5 class="fw-bold mb-1">${p.name}</h5>
          <p class="small text-muted-custom mb-0">${p.desc}</p>
        </div>
      </div>
      <div class="p-3 pt-0 d-flex justify-content-between align-items-center">
        <span class="fw-bold fs-5">$${p.price} MXN</span>
        <button class="btn btn-sm btn-earth add-to-cart" data-id="${p.id}"><i class="bi bi-plus-lg"></i> Agregar</button>
      </div>
    </article>`,
    )
    .join("");
}

function updateCartUI() {
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
  cartTotal.textContent = `$${cart.reduce((s, i) => s + i.price * i.qty, 0)} MXN`;
  cartEmpty.classList.toggle("d-none", cart.length > 0);
  checkoutBtn.disabled = !cart.length;
  cartItems.innerHTML = cart
    .map(
      (i) => `
    <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent text-reset">
      <div><strong>${i.name}</strong><div class="small text-muted-custom">${i.qty} x $${i.price} MXN</div></div>
      <button class="btn btn-sm btn-outline-danger remove-item" data-id="${i.id}" aria-label="Eliminar"><i class="bi bi-trash"></i></button>
    </li>`,
    )
    .join("");
}

productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart");
  const p = btn && PRODUCTS.find((x) => x.id === +btn.dataset.id);
  if (!p) return;
  const item = cart.find((x) => x.id === p.id);
  item ? item.qty++ : cart.push({ ...p, qty: 1 });
  updateCartUI();
  toastMessage.textContent = `"${p.name}" agregado al carrito.`;
  cartToast.show();
});

cartItems.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-item");
  if (!btn) return;
  cart = cart.filter((i) => i.id !== +btn.dataset.id);
  updateCartUI();
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCartUI();
});
checkoutBtn.addEventListener("click", () => {
  location.href = "gracias.html";
});

categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;
  categoryFilters
    .querySelectorAll("button")
    .forEach(
      (b) =>
        b.classList.replace("btn-earth", "btn-outline-earth") ||
        b.classList.remove("active"),
    );
  btn.classList.replace("btn-outline-earth", "btn-earth");
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!contactForm.checkValidity())
    return contactForm.classList.add("was-validated");
  contactForm.classList.remove("was-validated");
  contactForm.reset();
  contactSuccess.classList.remove("d-none");
  setTimeout(() => contactSuccess.classList.add("d-none"), 4000);
});

window.addEventListener("scroll", () =>
  backToTop.classList.toggle("show", scrollY > 300),
);
backToTop.addEventListener("click", () =>
  scrollTo({ top: 0, behavior: "smooth" }),
);

const setTheme = (t) => {
  document.documentElement.dataset.theme = t;
  localStorage.setItem("tiendita_theme", t);
  if (themeToggle)
    themeToggle.innerHTML = `<i class="bi bi-${t === "dark" ? "sun" : "moon-stars"}"></i>`;
};
setTheme(localStorage.getItem("tiendita_theme") || "light");
themeToggle?.addEventListener("click", () =>
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  ),
);

const visits = +localStorage.getItem("tiendita_visits") + 1;
localStorage.setItem("tiendita_visits", visits);
if (visitCounter) visitCounter.textContent = visits;

renderProducts();
updateCartUI();
