import { useCart } from '../context/CartContext.jsx';
import CartItem from './CartItem.jsx';
import CartSummary from './CartSummary.jsx';

export default function CartDrawer({ onClose }) {
  const { items, clearCart, busy } = useCart();

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" aria-label="Shopping cart" onClick={(e) => e.stopPropagation()}>
        <div className="row">
          <h2>Your cart</h2>
          <button className="link" onClick={onClose}>Close</button>
        </div>

        {items.length === 0 ? (
          <p className="status">Your cart is empty.</p>
        ) : (
          <>
            <ul className="items">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </ul>
            <CartSummary />
            <button className="btn danger" disabled={busy} onClick={clearCart}>
              Clear cart
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
