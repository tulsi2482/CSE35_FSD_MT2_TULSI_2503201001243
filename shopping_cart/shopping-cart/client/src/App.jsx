import { useState } from 'react';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import ProductModal from './components/ProductModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Header query={query} onSearch={setQuery} onOpenCart={() => setCartOpen(true)} />
      <main>
        <ProductList query={query} onSelect={setSelectedId} />
      </main>
      {selectedId && <ProductModal id={selectedId} onClose={() => setSelectedId(null)} />}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
      <Toast />
    </>
  );
}
