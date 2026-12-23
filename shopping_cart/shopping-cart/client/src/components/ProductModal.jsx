import { useEffect, useState } from 'react';
import { api, imageUrl } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../format.js';

export default function ProductModal({ id, onClose }) {
  const { addItem, busy } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    api.getProduct(id, controller.signal)
      .then(setProduct)
      .catch((err) => err.name !== 'AbortError' && setError(err.message));
    return () => controller.abort();
  }, [id]);

  return (
    <div className="overlay center" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Product details"
        onClick={(e) => e.stopPropagation()}>
        <button className="link close" onClick={onClose}>Close</button>
        {error && <p className="status error">{error}</p>}
        {!product && !error && <p className="status">Loading…</p>}
        {product && (
          <div className="detail">
            <img src={imageUrl(product.id)} alt={product.title} />
            <div>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <p className="muted">Rating {product.rating} · {product.stock} in stock</p>
              <p className="price">{money(product.price)}</p>
              <button className="btn" disabled={busy || product.stock < 1}
                onClick={() => addItem(product.id)}>
                Add to cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
