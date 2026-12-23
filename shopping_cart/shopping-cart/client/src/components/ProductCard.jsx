import { useCart } from '../context/CartContext.jsx';
import { imageUrl } from '../api.js';
import { money } from '../format.js';

export default function ProductCard({ product, onSelect }) {
  const { addItem, busy } = useCart();
  const soldOut = product.stock < 1;

  return (
    <article className="card">
      <button className="card-body" onClick={() => onSelect(product.id)}>
        <img src={imageUrl(product.id)} alt="" loading="lazy" />
        <h2>{product.title}</h2>
        <p className="muted">{product.category}</p>
        <p className="price">{money(product.price)}</p>
      </button>
      <button className="btn" disabled={busy || soldOut} onClick={() => addItem(product.id)}>
        {soldOut ? 'Out of stock' : 'Add to cart'}
      </button>
    </article>
  );
}
