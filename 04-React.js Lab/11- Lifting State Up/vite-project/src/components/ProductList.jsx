const ProductList = ({ setCart }) => {



 
  return (
    <div>
      <h2>Product List</h2>
      <p>ProductList component is ready.</p>
      <button onClick={() => {
setCart((prevCart) => [
  ...prevCart,
  { id: Date.now(), name: "Laptop", price: 50000 }
]);  }}>Add Laptop</button>
  <button onClick={() => {
setCart((prevCart) => [
  ...prevCart,
  { id: Date.now(), name: "Mobile", price: 20000 }
]);   }}>Add Mobile</button>
    
    </div>
  );
};

export default ProductList;