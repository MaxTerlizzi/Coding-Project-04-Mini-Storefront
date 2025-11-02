'use client';
export default function StatusMessage({ loading, error, empty }) {
  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (empty) return <p>No products match your filters.</p>;
  return null;
}
