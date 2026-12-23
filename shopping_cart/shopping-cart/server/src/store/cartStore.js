// In-memory cart: one shared cart, emptied when the server restarts.
import { httpError } from '../httpError.js';

const items = new Map(); // productId -> item

const round = (n) => Math.round(n * 100) / 100;

function checkQuantity(quantity, stock) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw httpError(400, 'Quantity must be a whole number of 1 or more');
  }
  if (quantity > stock) {
    throw httpError(400, `Only ${stock} in stock`);
  }
}

function findItem(id) {
  const item = items.get(Number(id));
  if (!item) throw httpError(404, 'Item is not in the cart');
  return item;
}

export function getCart() {
  return [...items.values()];
}

export function addItem(product, quantity = 1) {
  checkQuantity(quantity, product.stock);
  const total = (items.get(product.id)?.quantity ?? 0) + quantity;
  checkQuantity(total, product.stock);

  // Price is copied from the server's data, never taken from the client
  items.set(product.id, {
    id: product.id,
    title: product.title,
    price: product.price,
    discountPercentage: product.discountPercentage ?? 0,
    thumbnail: product.thumbnail,
    stock: product.stock,
    quantity: total,
  });
}

export function updateQuantity(id, quantity) {
  const item = findItem(id);
  checkQuantity(quantity, item.stock);
  item.quantity = quantity;
}

export function removeItem(id) {
  items.delete(findItem(id).id);
}

export function clearCart() {
  items.clear();
}

export function getSummary() {
  let totalItems = 0;
  let subtotal = 0;
  let discount = 0;

  for (const item of items.values()) {
    const line = item.price * item.quantity;
    totalItems += item.quantity;
    subtotal += line;
    discount += (line * item.discountPercentage) / 100;
  }

  return {
    uniqueItems: items.size,
    totalItems,
    subtotal: round(subtotal),
    discount: round(discount),
    total: round(round(subtotal) - round(discount)),
  };
}
