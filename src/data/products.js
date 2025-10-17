import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "iPhone 15", price: "$999" },
  { id: 2, name: "Samsung Galaxy S24", price: "$899" },
  { id: 3, name: "Google Pixel 9", price: "$799" },
];

export default function Products() {
  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id}>
          <Link to={`/products/${p.id}`}>
            <h3>{p.name} - {p.price}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
}
