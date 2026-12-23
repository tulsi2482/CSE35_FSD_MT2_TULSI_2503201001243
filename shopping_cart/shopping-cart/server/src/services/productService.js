// DummyJSON acts as our read-only product database.
import { httpError } from '../httpError.js';

const SOURCE = process.env.PRODUCTS_URL || 'https://dummyjson.com/products';
const CACHE_MS = 5 * 60 * 1000;

let cache = { data: null, expires: 0 };

export async function getAllProducts() {
  if (cache.data && Date.now() < cache.expires) return cache.data;

  try {
    // limit=0 returns every product (the default is only 30)
    const res = await fetch(`${SOURCE}?limit=0`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Source replied ${res.status}`);
    const { products } = await res.json();
    cache = { data: products, expires: Date.now() + CACHE_MS };
    return products;
  } catch (err) {
    console.error('Product fetch failed:', err.message);
    if (cache.data) return cache.data; // serve old data rather than fail
    throw httpError(502, 'Product database is unavailable');
  }
}

export async function getProductById(id) {
  const products = await getAllProducts();
  const product = products.find((p) => p.id === Number(id));
  if (!product) throw httpError(404, 'Product not found');
  return product;
}

export async function searchProducts(query) {
  const q = String(query ?? '').trim().toLowerCase();
  const products = await getAllProducts();
  if (!q) return products;

  return products.filter((p) =>
    [p.title, p.description, p.category, p.brand].some((field) =>
      field?.toLowerCase().includes(q)
    )
  );
}
