import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ query, onSelect }) {
  const [state, setState] = useState({ products: [], loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    // Wait until the user pauses typing (debounce)
    const timer = setTimeout(async () => {
      setState((s) => ({ ...s, loading: true, error: '' }));
      try {
        const q = query.trim();
        const { products } = q
          ? await api.searchProducts(q, controller.signal)
          : await api.getProducts(controller.signal);
        setState({ products, loading: false, error: '' });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setState({ products: [], loading: false, error: err.message });
        }
      }
    }, query ? 300 : 0);

    // Cancel the old request so stale results never overwrite new ones
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const { products, loading, error } = state;

  if (error) return <p className="status error">{error}</p>;
  if (loading && !products.length) return <p className="status">Loading products…</p>;
  if (!products.length) return <p className="status">No products found.</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onSelect={onSelect} />
      ))}
    </div>
  );
}
