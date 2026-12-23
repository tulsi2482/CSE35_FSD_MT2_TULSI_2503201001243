import { useCart } from '../context/CartContext.jsx';
import { imageUrl } from '../api.js';
import { money } from '../format.js';

export default function CartItem({ item }) {
  const { updateItem, deleteItem, busy } = useCart();

  return (
    <li className="item">
      <img src={imageUrl(item.id)} alt="" />
      <div>
        <p>{item.title}</p>
        <p className="muted">{money(item.price)} each</p>
        <div className="qty">
          <button aria-label={`Decrease ${item.title}`} disabled={busy || item.quantity <= 1}
            onClick={() => updateItem(item.id, item.quantity - 1)}>−</button>
          <span>{item.quantity}</span>
          <button aria-label={`Increase ${item.title}`} disabled={busy || item.quantity >= item.stock}
            onClick={() => updateItem(item.id, item.quantity + 1)}>+</button>
          <button className="link" disabled={busy} onClick={() => deleteItem(item.id)}>Remove</button>
        </div>
      </div>
      <strong>{money(item.price * item.quantity)}</strong>
    </li>
  );
}
