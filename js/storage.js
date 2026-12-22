let CART_KEY = "mini_store_cart";

export function loadCart() {
    let savedText = localStorage.getItem(CART_KEY);

    // If nothing was saved yet (first visit), return an empty cart array.
    if (savedText === null) {
        return [];
    }

    // turn the JSON string back into an array.
    let parsedCart = JSON.parse(savedText);
    return parsedCart;
}

export function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}