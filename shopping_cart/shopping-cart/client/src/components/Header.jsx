import SearchBar from './SearchBar.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Header({ query, onSearch, onOpenCart }) {
  const { summary } = useCart();

  return (
    <header className="header">
      <h1>ShopCart</h1>
      <SearchBar value={query} onChange={onSearch} />
      <button className="btn cart-btn" onClick={onOpenCart}>
        Cart <span className="badge">{summary.totalItems}</span>
      </button>
    </header>
  );
}
