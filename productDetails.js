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

//productDetails
const productDetails = document.querySelector(".product-details");
const id = new URLSearchParams(location.search).get("id");

const myProduct = dataItems.find((item) => item.id === Number(id));

const rating = Math.round(myProduct.rating);

productDetails.innerHTML = `
      <div class="left-side">
      <img src="${myProduct.img}" alt="${myProduct.title}" loading="lazy" />
      </div>

      <div class="right-side">
          <h2 class="title">${myProduct.title}</h2>
          <h3 class="price">${myProduct.price} L.E</h3> 
          <p class="description">${myProduct.description}</p>
          <p class="stock ${myProduct.inStock ? "in-stock" : "out-of-stock"}">${myProduct.inStock ? "In stock" : "Out of stock"}</p>
          <p class="stars" aria-label="${rating} out of 5">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</p>
          <button class="add-to-cart" data-id="${myProduct.id}">Add To Cart</button>
          <button class="buy"data-id="${myProduct.id}">Buy</button>
      </div>

`;

// addItemToCart
const buy = document.querySelector(".buy")
const cart = document.querySelector(".cart")
const addToCart = document.querySelector(".add-to-cart");

addToCart.addEventListener("click", () => {
    addItemToCart(myProduct);
});

let ItemsInCart = JSON.parse(localStorage.getItem("cart")) || []

function addItemToCart(theProduct){
  ItemsInCart.push(theProduct)
  console.log(ItemsInCart)
  localStorage.setItem("cart", JSON.stringify(ItemsInCart));
   cart.innerHTML = ItemsInCart.map(item=>`
  <div class="item-cart">
    <div class="left-side">
      <img src="${item.img}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="right-side">
          <h2 class="title">${item.title}</h2>
          <h3 class="price">${item.price} L.E</h3> 
          <p class="description">${item.description}</p>
          <button class="delete-from-cart" data-id="${item.id}">Delete</button>
      </div>
  </div>
  `)
}

const deleteItem = document.querySelector(".delete-from-cart")

cart.addEventListener("click", (e) => {

    if (e.target.classList.contains("delete-from-cart")) {

        const id = Number(e.target.dataset.id);

        ItemsInCart = ItemsInCart.filter(item => item.id !== id);

        e.target.closest(".item-cart").remove();
    }

});