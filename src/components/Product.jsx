import Card from './Card.jsx';

export default function Product({ title, price }) {
  return (
    <Card>
      <h2 className="product-title">{title}</h2>
      <p className="product-price">Price: ${price}</p>
    </Card>
  );
}
