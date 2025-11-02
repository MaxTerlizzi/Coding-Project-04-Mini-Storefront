export async function GET() {
  const products = [
    { id: 'p1', name: 'Laptop', price: 1200, category: 'Electronics', stock: 5 },
    { id: 'p2', name: 'Desk Chair', price: 150, category: 'Furniture', stock: 3 },
    { id: 'p3', name: 'Phone', price: 900, category: 'Electronics', stock: 4 },
    { id: 'p4', name: 'Notebook', price: 10, category: 'Stationery', stock: 20 },
    { id: 'p5', name: 'Pen Set', price: 15, category: 'Stationery', stock: 25 },
    { id: 'p6', name: 'Monitor', price: 300, category: 'Electronics', stock: 2 },
    { id: 'p7', name: 'Bookshelf', price: 120, category: 'Furniture', stock: 1 },
    { id: 'p8', name: 'Keyboard', price: 80, category: 'Electronics', stock: 5 },
    { id: 'p9', name: 'Office Lamp', price: 50, category: 'Furniture', stock: 4 },
    { id: 'p10', name: 'Planner', price: 20, category: 'Stationery', stock: 15 }
  ];
  return Response.json(products);
}
