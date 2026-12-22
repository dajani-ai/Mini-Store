# Mini Store: starter

The HTML and CSS are finished. You write the JavaScript.

## Run it

Open the folder in VS Code, right-click `index.html` and choose **Open with Live Server**.
Opening the file by double-clicking will not work, because the project uses modules.

## Files

- `index.html` – the page. The comments inside show the HTML you need to build for a product card and for a cart item.
- `style.css` – all the styles. You do not need to edit it.
- `js/app.js` – the starting point: data, event listeners
- `js/api.js` – fetching the products
- `js/storage.js` – saving and loading the cart
- `js/render.js` – drawing the cards and the cart

## The API

`https://dummyjson.com/products?limit=30`

Open it in your browser first. It answers with an object; the array of products is inside `products`.
The fields you need from each product: `id`, `title`, `price`, `category`, `thumbnail`.

## Elements already in the page

| id | What it is |
|---|---|
| `#product-grid` | where the product cards go |
| `#message` | loading, error and "no results" messages (add the class `error` for an error) |
| `#search` | the search box |
| `#category` | the category dropdown (it only has "All categories"; add the rest from the data) |
| `#sort` | the sort dropdown: values `default`, `low`, `high` |
| `#cart-list` | where the cart items go |
| `#cart-empty` | the "Your cart is empty" text (hide it when the cart has items) |
| `#cart-total` | the total price |
| `#cart-count` | the number of items, in the header |
| `#clear-cart` | the Clear cart button |
