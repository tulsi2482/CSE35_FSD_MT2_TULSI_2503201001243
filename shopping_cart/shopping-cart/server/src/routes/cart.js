import { Router } from 'express';
import { getProductById } from '../services/productService.js';
import * as cart from '../store/cartStore.js';

const router = Router();

// Every cart change replies with the fresh cart and summary
const snapshot = () => ({ items: cart.getCart(), summary: cart.getSummary() });

router.get('/', (req, res) => res.json(snapshot()));

router.get('/summary', (req, res) => res.json(cart.getSummary()));

router.post('/', async (req, res) => {
  const { productId, quantity } = req.body ?? {};
  const product = await getProductById(productId);
  cart.addItem(product, quantity);
  res.status(201).json(snapshot());
});

router.put('/:id', (req, res) => {
  cart.updateQuantity(req.params.id, req.body?.quantity);
  res.json(snapshot());
});

router.delete('/:id', (req, res) => {
  cart.removeItem(req.params.id);
  res.json(snapshot());
});

// Matches both DELETE /cart and DELETE /cart/
router.delete('/', (req, res) => {
  cart.clearCart();
  res.json(snapshot());
});

export default router;
