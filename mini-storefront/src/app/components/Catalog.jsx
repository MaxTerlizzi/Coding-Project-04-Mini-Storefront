'use client';
import { useEffect, useState } from 'react';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import CartSummary from './CartSummary';
import StatusMessage from './StatusMessage';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => setError('Failed to fetch products'))
      .finally(() => setLoading(false));
  }, []);

  // Simulate stock updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(prev =>
        prev.map(p => ({
          ...p,
          stock: Math.max(0, p.stock + (Math.floor(Math.random() * 3) - 1))
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter products
  const filtered = products.filter(p => 
    (category ? p.category === category : true) &&
    (maxPrice ? p.price <= parseFloat(maxPrice) : true)
  );

  // Add to cart
  const addToCart = product => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const decrementCart = id => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter(item => item.quantity > 0)
    );
  };

  const resetCart = () => setCart([]);

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <CategoryFilter value={category} onChange={setCategory} />
        <PriceFilter value={maxPrice} onChange={setMaxPrice} />
      </div>

      <CartSummary cart={cart} decrement={decrementCart} reset={resetCart} />

      <StatusMessage loading={loading} error={error} empty={!loading && filtered.length === 0} />

      <ProductList products={filtered} addToCart={addToCart} />
    </div>
  );
}
