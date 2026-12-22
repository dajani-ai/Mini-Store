export function renderCart(cart) {
  let list = document.querySelector("#cart-list");
  let emptyMessage = document.querySelector("#cart-empty");
  let totalElement = document.querySelector("#cart-total");
  let countElement = document.querySelector("#cart-count");

  let allItemsHtml = "";
  let totalQuantity = 0;
  let totalPrice = 0;

  for (let item of cart) {
    let unitPriceText = "$" + item.price.toFixed(2);
    let lineTotal = item.price * item.qty;
    let lineTotalText = "$" + lineTotal.toFixed(2);

    let itemHtml =
      '<li class="cart-item">' +
      '<img class="cart-img" src="' + item.thumbnail + '">' +
      '<div class="cart-info">' +
      '<p class="cart-title">' + item.title + "</p>" +
      '<p class="muted">' + unitPriceText + "</p>" +
      "</div>" +
      '<div class="qty">' +
      '<button class="qty-btn" data-action="minus" data-id="' + item.id + '">−</button>' +
      "<span>" + item.qty + "</span>" +
      '<button class="qty-btn" data-action="plus" data-id="' + item.id + '">+</button>' +
      "</div>" +
      '<p class="cart-line">' + lineTotalText + "</p>" +
      '<button class="remove-btn" data-action="remove" data-id="' + item.id + '">✕</button>' +
      "</li>";

    allItemsHtml = allItemsHtml + itemHtml;
    totalQuantity = totalQuantity + item.qty;
    totalPrice = totalPrice + lineTotal;
  }

  countElement.textContent = String(totalQuantity);
  totalElement.textContent = "$" + totalPrice.toFixed(2);
  list.innerHTML = allItemsHtml;

  if (cart.length === 0) {
    emptyMessage.hidden = false;
  } 
  else {
    emptyMessage.hidden = true;
  }
}


export function renderMessage(text) {
  let messageBox = document.querySelector("#message");
  messageBox.textContent = text;
}


export function renderProducts(products) {
  let grid = document.querySelector("#product-grid");
  let allCardsHtml = "";

  for (let product of products) {
    let priceText = "$" + product.price.toFixed(2);

    let cardHtml =
      '<article class="card">' +
      '<img class="card-img" src="' + product.thumbnail + '">' +
      '<p class="card-category">' + product.category + "</p>" +
      '<h3 class="card-title">' + product.title + "</h3>" +
      '<p class="card-price">' + priceText + "</p>" +
      '<button class="btn" data-id="' + product.id + '">Add to cart</button>' +
      "</article>";

    allCardsHtml = allCardsHtml + cardHtml;
  }

  grid.innerHTML = allCardsHtml;
}


export function renderCategories(categories) {
  let select = document.querySelector("#category");
  let optionsHtml = "<option value='all'>all categories</option>";

  for (let i = 0; i < categories.length; i++) {
    let category = categories[i];
    optionsHtml = optionsHtml + '<option value="' + category + '">' + category + "</option>";
  }

  select.innerHTML = optionsHtml;
}