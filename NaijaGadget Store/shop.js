// ── ADD TO CART ──────────────────────────────────────────────
document.querySelectorAll(".shop-card__btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.closest(".shop-card");
    const name = card.querySelector(".shop-card__name").textContent.trim();

    const item = {
      name: name,
      category: card.querySelector(".shop-card__category").textContent.trim(),
      price: parseInt(
        card
          .querySelector(".shop-card__price")
          .textContent.replace(/[^\d]/g, "")
      ),
      img: card.querySelector("img").src,
    };

    const cart = JSON.parse(localStorage.getItem("naija_cart") || "[]");
    const alreadyInCart = cart.some((cartItem) => cartItem.name === name);

    if (!alreadyInCart) {
      cart.push(item);
      localStorage.setItem("naija_cart", JSON.stringify(cart));
    }

    window.location.href = "checkout.html";
  });
});

// ── HELPERS ──────────────────────────────────────────────────
function getCategory(card) {
  return card
    .querySelector(".shop-card__category")
    .textContent.trim()
    .toLowerCase();
}

function getPrice(card) {
  return parseInt(
    card.querySelector(".shop-card__price").textContent.replace(/[^\d]/g, "")
  );
}

function getName(card) {
  return card
    .querySelector(".shop-card__name")
    .textContent.trim()
    .toLowerCase();
}

function getReviews(card) {
  const text = card.querySelector(
    ".shop-card__stars span:last-child"
  ).textContent;
  return parseInt(text.replace(/[^\d]/g, "")) || 0;
}

function getStars(card) {
  const starsText = card.querySelector(".stars").textContent;
  return (starsText.match(/★/g) || []).length;
}

// ── FILTER + SEARCH LOGIC ────────────────────────────────────
const searchInput = document.getElementById("product-search");
const sortSelect = document.querySelector(".shop-topbar select");
const emptyMsg = document.getElementById("search-empty");
const shopGrid = document.querySelector(".shop-grid");

const CATEGORY_MAP = {
  Phones: (card) => getCategory(card) === "phones",
  Laptops: (card) => getCategory(card) === "laptops",
  "Smart Watches": (card) =>
    ["watches", "smart watches"].includes(getCategory(card)),
  Headphones: (card) => getCategory(card) === "headphones",
  Accessories: (card) => getCategory(card) === "accessories",
};

const PRICE_MAP = {
  "Under ₦200,000": (p) => p < 200000,
  "₦200,000 – ₦500,000": (p) => p >= 200000 && p <= 500000,
  "₦500,000 – ₦1,000,000": (p) => p >= 500000 && p <= 1000000,
  "Above ₦1,000,000": (p) => p > 1000000,
};

function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();

  const checkedCategories = [
    ...document.querySelectorAll(".filter-group input[type='checkbox']"),
  ]
    .filter((cb) => {
      const label = cb.closest("label").textContent.trim();
      return cb.checked && CATEGORY_MAP[label];
    })
    .map((cb) => cb.closest("label").textContent.trim());

  const checkedPrices = [
    ...document.querySelectorAll(".filter-group input[type='checkbox']"),
  ]
    .filter((cb) => {
      const label = cb.closest("label").textContent.trim();
      return cb.checked && PRICE_MAP[label];
    })
    .map((cb) => cb.closest("label").textContent.trim());

  let visible = 0;

  document.querySelectorAll(".shop-card").forEach((card) => {
    const name = getName(card);
    const price = getPrice(card);

    const searchMatch = query === "" || name.includes(query);

    const categoryMatch =
      checkedCategories.length === 0 ||
      checkedCategories.some((label) => CATEGORY_MAP[label](card));

    const priceMatch =
      checkedPrices.length === 0 ||
      checkedPrices.some((label) => PRICE_MAP[label](price));

    const show = searchMatch && categoryMatch && priceMatch;
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });

  emptyMsg.style.display = visible === 0 ? "block" : "none";

  // Scroll to first visible card when searching
  if (query !== "") {
    const firstVisible = [...document.querySelectorAll(".shop-card")].find(
      (card) => card.style.display !== "none"
    );
    if (firstVisible) {
      firstVisible.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

// ── SORT LOGIC ───────────────────────────────────────────────
function applySort() {
  const sortValue = sortSelect.value;
  const cards = [...shopGrid.querySelectorAll(".shop-card")];

  cards.sort((a, b) => {
    if (sortValue === "Price: Low to High") return getPrice(a) - getPrice(b);
    if (sortValue === "Price: High to Low") return getPrice(b) - getPrice(a);
    if (sortValue === "Most Popular") return getReviews(b) - getReviews(a);
    if (sortValue === "Top Rated") return getStars(b) - getStars(a);
    return 0; // "Sort By" — keep original order
  });

  cards.forEach((card) => shopGrid.appendChild(card));
  applyFilters();
}

// ── EVENT LISTENERS ──────────────────────────────────────────
searchInput.addEventListener("input", applyFilters);

sortSelect.addEventListener("change", applySort);

document
  .querySelectorAll(".filter-group input[type='checkbox']")
  .forEach((cb) => {
    cb.addEventListener("change", applyFilters);
  });
