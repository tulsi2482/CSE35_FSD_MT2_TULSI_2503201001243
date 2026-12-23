// The ONLY place that talks to the network, and it only talks to Express.
const BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, { method = 'GET', body, signal } = {}) {
  const res = await fetch(BASE + path, {
    method,
    signal,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error(data?.message || 'Cannot reach the server');
  }
  return data;
}

// Product pictures also come through Express
export const imageUrl = (id) => `${BASE}/products/${id}/image`;

export const api = {
  getProducts: (signal) => request('/products', { signal }),
  getProduct: (id, signal) => request(`/products/${id}`, { signal }),
  searchProducts: (q, signal) =>
    request(`/products/search?q=${encodeURIComponent(q)}`, { signal }),
  getCart: () => request('/cart'),
  addItem: (productId, quantity = 1) =>
    request('/cart', { method: 'POST', body: { productId, quantity } }),
  updateItem: (id, quantity) =>
    request(`/cart/${id}`, { method: 'PUT', body: { quantity } }),
  deleteItem: (id) => request(`/cart/${id}`, { method: 'DELETE' }),
  clearCart: () => request('/cart', { method: 'DELETE' }),
  getSummary: () => request('/cart/summary'),
};
