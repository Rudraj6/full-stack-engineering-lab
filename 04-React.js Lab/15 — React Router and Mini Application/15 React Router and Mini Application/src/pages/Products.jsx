import { Link } from "react-router";
import products from "../data/products";

const Products = () => {
  return (
    <>
      <h1>Products</h1>

      {products.map(product => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>Price: ₹{product.price}</p>

          <Link to={`/products/${product.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </>
  );
};

export default Products;