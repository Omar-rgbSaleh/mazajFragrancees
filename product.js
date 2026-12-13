import dataItems from "./itemsData.js";

const menuIconOpen = document.querySelector(".open-menu");
const menuIconClose = document.querySelector(".close-menu");
const dragMenu = document.querySelector(".menu-drag");
const linkMenu = document.querySelectorAll(".link-menu");

const cartIconOpen = document.querySelector(".open-cart");
const cartIconClose = document.querySelector(".close-cart");
const cartDrag = document.querySelector(".cart-drag");

const searchIconOpen = document.querySelector(".open-search");
const searchIconClose = document.querySelector(".close-search");
const searchDrag = document.querySelector(".search-drag");

const searchItem = document.querySelector(".search-item");
const itemsSearchResult = document.querySelector(".items-search-result");
const recommended = document.querySelector(".recommended");

const drawers = [cartDrag, searchDrag, dragMenu];

const openDrawer = (drawer) => {
  drawer.classList.add("show");
  document.body.style.overflow = "hidden";
};

const closeDrawer = (drawer) => {
  drawer.classList.remove("show");
  document.body.style.overflow = "";
};

// cart
cartIconOpen.addEventListener("click", () => {
  openDrawer(cartDrag);
});
cartIconClose.addEventListener("click", () => {
  closeDrawer(cartDrag);
});

// search
searchIconOpen.addEventListener("click", () => {
  openDrawer(searchDrag);
  searchItem.focus();
  recommended.innerHTML = `
  <h3 class="recommended-title">Recommended</h3>
  <div class="recommended-grid">
    ${dataItems
      .filter((item) => item.rating === 5)
      .slice(0, 4)
      .map(productCard)
      .join("")}
  </div>
`;
});
searchIconClose.addEventListener("click", () => {
  closeDrawer(searchDrag);
  searchItem.value = "";
  itemsSearchResult.innerHTML = "";
  recommended.classList.remove("hide");
});


// menu
menuIconOpen.addEventListener("click", () => {
  openDrawer(dragMenu);
});
menuIconClose.addEventListener("click", () => {
  closeDrawer(dragMenu);
});

linkMenu.forEach((link) => {
  link.addEventListener("click", () => {
    closeDrawer(dragMenu);
  });
});

// close by clicking the dark overlay or pressing Escape
drawers.forEach((drawer) => {
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer(drawer);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") drawers.forEach(closeDrawer);
});

// products
const productCard = (item) => {
  const rating = Math.round(item.rating);

  return `
    <a class="product" href="./productDetails.html?id=${item.id}">
      <img src="${item.img}" alt="${item.title}" loading="lazy" />
      <div class="info">
        <p class="category">For ${item.category}</p>
        <p class="stars" aria-label="${rating} out of 5">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</p>
        <h3>${item.title}</h3>
        <p class="description">${item.description}</p>
        <h3 class="price">${item.price} L.E</h3>
        <button class="add-to-cart">Add To Cart</button>
      </div>
    </a>
  `;
};

// search
searchItem.addEventListener("input", () => {
  const query = searchItem.value.trim().toLowerCase();

  if (!query) {
    itemsSearchResult.innerHTML = "";
    recommended.classList.remove("hide");
    return;
  }

  const searchResult = dataItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query),
  );

  itemsSearchResult.innerHTML = searchResult.length
    ? searchResult.map(productCard).join("")
    : '<p class="no-results">No results found</p>';
});


//products.html
const shopAll = document.querySelector(".shop-all");
if (shopAll) shopAll.innerHTML += dataItems.map(productCard).join("");

//bestSellers.html
const bestSellers = document.querySelector(".best-seller");
if (bestSellers) bestSellers.innerHTML += dataItems.filter(item=>item.rating === 5).map(productCard).join("");

//forhim.html
const forHim = document.querySelector(".for-him");
if (forHim) forHim.innerHTML += dataItems.filter(item=>item.category === "him").map(productCard).join("");

//forher.html
const forHer = document.querySelector(".for-her");
if (forHer) forHer.innerHTML += dataItems.filter(item=>item.category === "her").map(productCard).join("");

//forher.html
const unisex = document.querySelector(".unisex");
if (unisex) unisex.innerHTML += dataItems.filter(item=>item.category === "unisex").map(productCard).join("");