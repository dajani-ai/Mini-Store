let API_URL = "https://dummyjson.com/products?limit=30";

export async function fetchProducts() {
  let response = await fetch(API_URL);
  let data = await response.json();
  return data.products;
}