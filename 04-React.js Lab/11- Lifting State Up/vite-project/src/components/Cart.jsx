
const Cart = ({cart, setCart}) =>{

  const removeItem = (id) => {
  setCart((prevCart) =>
    prevCart.filter((item) => item.id !== id)
  );
};
  


    return (
        <>
        <h2>Cart</h2>
        <p>Total item: {cart.length}</p>
        <p>Total Price: {cart.reduce(
  (total, item) => total + item.price,
  0
)}</p>     

{cart.length === 0 ? (
  <p>Your cart is empty!</p>
) : (
  <p>Items in your cart</p>
)} {
    
}

<div>

    {cart.map((cart, id) => (
        <div key={cart.id}>
            <h2> {cart.name}</h2>
           
            <p>Price: {cart.price}</p>
                        <button onClick={() => removeItem(cart.id)}>
              Remove Item
            </button>
        </div>
    ))}
</div>


        
        </>
    );

};

export default Cart;