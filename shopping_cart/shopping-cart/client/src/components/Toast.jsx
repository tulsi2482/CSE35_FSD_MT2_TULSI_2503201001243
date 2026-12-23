import { useCart } from '../context/CartContext.jsx';

// Shows cart errors, e.g. "Only 5 in stock"
export default function Toast() {
  const { error, dismissError } = useCart();
  if (!error) return null;

  return (
    <div className="toast" role="alert">
      {error}
      <button className="link" onClick={dismissError}>Dismiss</button>
    </div>
  );
}
