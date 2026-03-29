///////////////////////////////////////////////////////////
// Set current year
const yearEl = document.querySelector(".year");
yearEl.textContent = new Date().getFullYear();

///////////////////////////////////////////////////////////
// Mobile navigation toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const header = document.querySelector(".header");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav a");

  function openMenu() {
    nav.classList.add("active");
    header.classList.add("nav-open");
    const menuIcon = document.querySelector(
      '.icon-mobile-nav[name="menu-outline"]'
    );
    const closeIcon = document.querySelector(
      '.icon-mobile-nav[name="close-outline"]'
    );
    if (menuIcon) menuIcon.style.display = "none";
    if (closeIcon) closeIcon.style.display = "block";
  }

  function closeMenu() {
    nav.classList.remove("active");
    header.classList.remove("nav-open");
    const menuIcon = document.querySelector(
      '.icon-mobile-nav[name="menu-outline"]'
    );
    const closeIcon = document.querySelector(
      '.icon-mobile-nav[name="close-outline"]'
    );
    if (menuIcon) menuIcon.style.display = "block";
    if (closeIcon) closeIcon.style.display = "none";
  }

  toggle.addEventListener("click", () => {
    if (nav.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      const href = link.getAttribute("href");
      closeMenu();
      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

///////////////////////////////////////////////////////////
// Product category filter
const buttons = document.querySelectorAll(".segment-btn");
const products = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchInput");

const featuredProducts = [
  "IPhone 12",
  'MacBook Pro 14" and 16"',
  "Airpods Max",
  "iPhone 17 Pro Max",
  "AirPods Pro 3",
  "iPhone Air",
  "iPhone 13",
  "Macbook pro",
  "Apple Watch Ultra 3",
  "Apple Watch Series 11",
];

// Show featured products on page load
window.addEventListener("DOMContentLoaded", () => {
  products.forEach((product) => {
    const productName = product.querySelector("h3").textContent.trim();
    product.style.display = featuredProducts.includes(productName)
      ? ""
      : "none";
  });
});

/* CATEGORY FILTER */
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".segment-btn.active").classList.remove("active");
    button.classList.add("active");

    const category = button.getAttribute("data-category");

    products.forEach((product) => {
      const productName = product.querySelector("h3").textContent.trim();
      if (category === "all") {
        product.style.display = featuredProducts.includes(productName)
          ? ""
          : "none";
      } else {
        product.style.display = product.classList.contains(category)
          ? ""
          : "none";
      }
    });
  });
});

/* SEARCH */
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  if (value === "") {
    const activeCategory = document
      .querySelector(".segment-btn.active")
      .getAttribute("data-category");
    products.forEach((product) => {
      const productName = product.querySelector("h3").textContent.trim();
      if (activeCategory === "all") {
        product.style.display = featuredProducts.includes(productName)
          ? ""
          : "none";
      } else {
        product.style.display = product.classList.contains(activeCategory)
          ? ""
          : "none";
      }
    });
    return;
  }

  products.forEach((product) => {
    const title = product.querySelector("h3").textContent.toLowerCase();
    product.style.display = title.includes(value) ? "" : "none";
  });
});

///////////////////////////////////////////////////////////
// Add to cart — homepage product section
document.querySelectorAll(".cart-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.closest(".product-card");
    const name = card.querySelector("h3").textContent.trim();

    const item = {
      name: name,
      category: card.classList[1] || "",
      price: parseInt(
        card.querySelector("p").textContent.replace(/[^\d]/g, "")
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

///////////////////////////////////////////////////////////
// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  },
  { threshold: 0.15 }
);
reveals.forEach((reveal) => observer.observe(reveal));

///////////////////////////////////////////////////////////
// Flexbox gap Safari fix
function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";
  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));
  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  if (!isSupported) document.body.classList.add("no-flexbox-gap");
}
checkFlexGap();
