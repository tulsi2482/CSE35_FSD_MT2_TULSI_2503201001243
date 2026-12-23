import { useCart } from '../context/CartContext.jsx';
import { money } from '../format.js';

export default function CartSummary() {
  const { summary } = useCart();

  return (
    <dl className="summary">
      <div className="row"><dt>Items</dt><dd>{summary.totalItems}</dd></div>
      <div className="row"><dt>Subtotal</dt><dd>{money(summary.subtotal)}</dd></div>
      <div className="row"><dt>Discount</dt><dd>−{money(summary.discount)}</dd></div>
      <div className="row total"><dt>Total</dt><dd>{money(summary.total)}</dd></div>
    </dl>
  );
}
