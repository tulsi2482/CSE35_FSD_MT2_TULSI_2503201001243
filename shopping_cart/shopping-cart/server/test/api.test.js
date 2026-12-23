import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

// Stand-in for DummyJSON so the tests run offline
const products = [
  { id: 1, title: 'Red Phone', description: 'A phone', category: 'smartphones', thumbnail: 'data:text/plain,pic', price: 100, discountPercentage: 10, stock: 5 },
  { id: 2, title: 'Desk Lamp', description: 'A lamp', category: 'home', price: 19.99, discountPercentage: 0, stock: 3 },
];
const realFetch = globalThis.fetch;
globalThis.fetch = (url, options) =>
  String(url).startsWith('https://dummyjson.com')
    ? Promise.resolve(Response.json({ products }))
    : realFetch(url, options);

test('all endpoints', async (t) => {
  const server = createApp().listen(0);
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;

  const call = async (method, path, body) => {
    const res = await realFetch(base + path, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, data: await res.json() };
  };

  assert.equal((await call('GET', '/products')).data.total, 2);
  assert.equal((await call('GET', '/products/1')).data.title, 'Red Phone');
  const image = await realFetch(`${base}/products/1/image`);
  assert.equal(await image.text(), 'pic');
  assert.equal((await call('GET', '/products/99')).status, 404);
  assert.equal((await call('GET', '/products/search?q=PHONE')).data.total, 1);

  assert.equal((await call('POST', '/cart', { productId: 1, quantity: 2 })).status, 201);
  await call('POST', '/cart', { productId: 2 });
  assert.equal((await call('GET', '/cart')).data.items.length, 2);
  assert.equal((await call('POST', '/cart', { productId: 1, quantity: 4 })).status, 400);
  assert.equal((await call('PUT', '/cart/1', { quantity: 0 })).status, 400);
  assert.equal((await call('PUT', '/cart/1', { quantity: 3 })).status, 200);

  assert.deepEqual((await call('GET', '/cart/summary')).data, {
    uniqueItems: 2, totalItems: 4, subtotal: 319.99, discount: 30, total: 289.99,
  });

  assert.equal((await call('DELETE', '/cart/2')).data.items.length, 1);
  assert.equal((await call('DELETE', '/cart/2')).status, 404);
  assert.equal((await call('DELETE', '/cart/')).data.items.length, 0);
});
