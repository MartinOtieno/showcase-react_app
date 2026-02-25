import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div>

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p>${product.price}</p>

      <Link to={`/edit/${product.id}`}>
        Edit
      </Link>

    </div>
  );

}