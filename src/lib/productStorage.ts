import { products as defaultProducts } from "../data/products";
import { Product } from "../types";

const CUSTOM_PRODUCTS_KEY = "rr_custom_products";

export function getCustomProducts(): Product[] {
  const rawValue = localStorage.getItem(CUSTOM_PRODUCTS_KEY);
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as Product[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getAllProducts(): Product[] {
  return [...defaultProducts, ...getCustomProducts()];
}

export function addCustomProduct(product: Product): Product[] {
  const customProducts = getCustomProducts();
  const updated = [product, ...customProducts];
  localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(updated));
  return updated;
}
