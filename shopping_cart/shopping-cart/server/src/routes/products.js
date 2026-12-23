import { Router } from 'express';
import { httpError } from '../httpError.js';
import {
  getAllProducts,
  getProductById,
  searchProducts,
} from '../services/productService.js';

const router = Router();

router.get('/', async (req, res) => {
  const products = await getAllProducts();
  res.json({ products, total: products.length });
});

// Must be declared BEFORE '/:id', otherwise "search" is treated as an id
router.get('/search', async (req, res) => {
  const products = await searchProducts(req.query.q);
  res.json({ products, total: products.length });
});

// Extra endpoint: relays the picture so the browser never contacts DummyJSON
router.get('/:id/image', async (req, res) => {
  const { thumbnail } = await getProductById(req.params.id);
  const image = await fetch(thumbnail, { signal: AbortSignal.timeout(10_000) })
    .catch(() => null);
  if (!image?.ok) throw httpError(502, 'Image is unavailable');
  res.set('Cache-Control', 'public, max-age=86400');
  res.type(image.headers.get('content-type') || 'application/octet-stream');
  res.send(Buffer.from(await image.arrayBuffer()));
});

router.get('/:id', async (req, res) => {
  res.json(await getProductById(req.params.id));
});

export default router;
