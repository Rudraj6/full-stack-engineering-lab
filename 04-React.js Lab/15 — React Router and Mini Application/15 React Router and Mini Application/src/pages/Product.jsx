import { useParams } from "react-router";
import products from "../data/products";

const Product = () => {
  const { id } = useParams();

  const product = products.find(
    item => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <>
      <h1>{product.name}</h1>
      <p>Product ID: {product.id}</p>
      <p>Price: ₹{product.price}</p>
    </>
  );
};

export default Product;