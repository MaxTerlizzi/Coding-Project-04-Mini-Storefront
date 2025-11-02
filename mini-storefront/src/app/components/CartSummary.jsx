'use client';
export default function CartSummary({ cart, decrement, reset }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ marginBottom: '1rem' }}>
      <h2>Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</h2>
      <p>Total: ${total.toFixed(2)}</p>
      {cart.map(item => (
        <div key={item.id}>
          {item.name} x {item.quantity}
          <button onClick={() => decrement(item.id)}>-</button>
        </div>
      ))}
      <button onClick={reset}>Reset Cart</button>
    </div>
  );
}
