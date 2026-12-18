import Product from './Product.jsx';

const productData = [
  { id: 1, title: 'Laptop', price: 1200 },
  { id: 2, title: 'Phone', price: 800 },
  { id: 3, title: 'Tablet', price: 600 },
];

export default function ProductList() {
  return (
    <section className="catalog">
      <h2>Products</h2>
      <div className="catalog-grid">
        {productData.map(({ id, title, price }) => (
          <Product key={id} title={title} price={price} />
        ))}
      </div>
    </section>
  );
}
