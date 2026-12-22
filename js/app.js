import {fetchProducts} from "./api.js";
import {loadCart, saveCart} from "./storage.js";
import {renderProducts, renderCart, renderMessage, renderCategories} from "./render.js";

let allProducts = [];
let cart = [];

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const clearCartButton = document.querySelector("#clear-cart");
const productGrid = document.querySelector("#product-grid");
const cartItemsBox = document.querySelector("#cart-list");

cart = loadCart();
renderCart(cart);
renderMessage("Loading products...");
fetchProducts().then(function (products) {
    allProducts = products;
    renderProducts(allProducts);
    renderCategories(getUniqueCategories(allProducts));
    renderMessage("");
})

clearCartButton.addEventListener("click", function () {
  cart = [];
  saveCart(cart);
  renderCart(cart);
});

searchInput.addEventListener("input", updateCatalog);
categorySelect.addEventListener("change", updateCatalog);
sortSelect.addEventListener("change", updateCatalog);

// Small helper: find an item with a matching id in any array.
function findById(list, targetId) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === targetId) {
      return list[i];
    }
  }
  return null;
}


productGrid.addEventListener("click", function (event) {
    const button = event.target.closest("[data-id]");
    if (button === null) {
        return;
    }

    const productId = Number(button.dataset.id);
    const chosenProduct = findById(allProducts, productId);
    if (chosenProduct === null) {
        return;
    }

    const existingItem = findById(cart, productId);

    if (existingItem !== null) {
        existingItem.qty = existingItem.qty + 1;
    } 
    else {
        cart.push({
        id: chosenProduct.id,
        title: chosenProduct.title,
        price: chosenProduct.price,
        thumbnail: chosenProduct.thumbnail,
        qty: 1,
        });
    }

    saveCart(cart);
    renderCart(cart);
});


// Small helper: return a new array without the item that matches targetId.
function removeItemById(list, targetId) {
  let updatedList = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].id !== targetId) {
      updatedList.push(list[i]);
    }
  }
  return updatedList;
}


cartItemsBox.addEventListener("click", function (event) {
  // Find the clicked cart action button (+, -, or remove).
  const button = event.target.closest("button[data-action]");
  if (button === null) {
    return;
  }

  const action = button.dataset.action;
  const productId = Number(button.dataset.id);

  const item = findById(cart, productId);
  if (item === null) {
    return;
  }

  if (action === "plus") {
    item.qty = item.qty + 1;
  }

  if (action === "minus" && item.qty > 1) {
    item.qty = item.qty - 1;
  }

  if (action === "remove") {
    cart = removeItemById(cart, productId);
  }

  saveCart(cart);
  renderCart(cart);
});


function getUniqueCategories(products) {
  let categories = [];

  for (let i = 0; i < products.length; i++) {
    let category = products[i].category;
    let alreadyExists = false;

    for (let j = 0; j < categories.length; j++) {
      if (categories[j] === category) {
        alreadyExists = true;
      }
    }

    if (alreadyExists === false) {
      categories.push(category);
    }
  }

  return categories;
}


function updateCatalog() {
  let searchText = "";

  if (searchInput !== null) {
    searchText = searchInput.value.trim().toLowerCase();
  }

  let selectedCategory = "all";
  if (categorySelect !== null) {
    selectedCategory = categorySelect.value;
  }

  let sortMode = "default";
  if (sortSelect !== null) {
    sortMode = sortSelect.value;
  }

  // Filter by search text and category.
  let visibleProducts = [];
  for (let i = 0; i < allProducts.length; i++) {
    let product = allProducts[i];
    let matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    let titleText = product.title.toLowerCase();
    let matchesSearch = searchText === "" || titleText.indexOf(searchText) !== -1;

    if (matchesCategory && matchesSearch) {
      visibleProducts.push(product);
    }
  }
  if (visibleProducts.length === 0) {
    renderMessage("No products match.");
  } 
  else {
    renderMessage("");
  }

  // Sort with a plain bubble-style loop (no .sort() callback needed).
  if (sortMode === "low" || sortMode === "high") {
    for (let i = 0; i < visibleProducts.length; i++) {
      for (let j = i + 1; j < visibleProducts.length; j++) {
        let shouldSwap = false;
        if (sortMode === "low" && visibleProducts[i].price > visibleProducts[j].price) {
          shouldSwap = true;
        }
        if (sortMode === "high" && visibleProducts[i].price < visibleProducts[j].price) {
          shouldSwap = true;
        }
        if (shouldSwap) {
          let temp = visibleProducts[i];
          visibleProducts[i] = visibleProducts[j];
          visibleProducts[j] = temp;
        }
      }
    }
  }

  renderProducts(visibleProducts);
}