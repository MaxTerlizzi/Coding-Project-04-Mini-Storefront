'use client';
export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{ border: '1px solid gray', padding: '1rem' }}>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <p>Category: {product.category}</p>
      <p>Stock: {product.stock}</p>
      <button
        onClick={() => addToCart(product)}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
      </button>
    </div>
  );
}
