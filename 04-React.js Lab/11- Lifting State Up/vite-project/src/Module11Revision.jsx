
import "./Module11Revision.css";

const CodeExample = ({ title, code }) => (
  <section className="m11-code-section">
    <h3>{title}</h3>
    <pre><code>{code}</code></pre>
  </section>
);

const examples = {
  parentState: `import { useState } from "react";

const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <>
      <ProductList setCart={setCart} />
      <Cart cart={cart} setCart={setCart} />
    </>
  );
};`,

  passingProps: `// Pass state to Cart
<Cart cart={cart} />

// Pass update function to ProductList
<ProductList setCart={setCart} />

// Receive props in a child
const Cart = ({ cart }) => {
  return <p>Total items: {cart.length}</p>;
};`,

  addItems: `const addLaptop = () => {
  setCart((prevCart) => [
    ...prevCart,
    { id: Date.now(), name: "Laptop", price: 50000 }
  ]);
};`,

  removeItems: `const removeItem = (id) => {
  setCart((prevCart) =>
    prevCart.filter((item) => item.id !== id)
  );
};`,

  total: `const totalPrice = cart.reduce(
  (total, item) => total + item.price,
  0
);`,

  render: `{cart.length === 0 ? (
  <p>Your cart is empty!</p>
) : (
  <p>Items in your cart</p>
)}

{cart.map((cartItem) => (
  <div key={cartItem.id}>
    <h3>{cartItem.name}</h3>
    <p>Price: ₹{cartItem.price}</p>
    <button onClick={() => removeItem(cartItem.id)}>
      Remove Item
    </button>
  </div>
))}`
};

const Module11Revision = () => (
  <main className="m11-revision">
    <header className="m11-header">
      <p>REACT.JS LAB · MODULE 11</p>
      <h1>Lifting State Up</h1>
      <p>Sharing state and coordinating sibling components.</p>
    </header>

    <section className="m11-card">
      <h2>1. Understanding Lifting State Up</h2>
      <p>
        When sibling components need the same data, move that
        state into their nearest common parent.
      </p>
      <ul>
        <li>The parent owns the shared state.</li>
        <li>Children receive data through props.</li>
        <li>Children can request updates through callback props.</li>
      </ul>
    </section>

    <section className="m11-card">
      <h2>2. Parent owns the state</h2>
      <p>Use useState in the common parent component.</p>
      <CodeExample title="App.jsx" code={examples.parentState} />
    </section>

    <section className="m11-card">
      <h2>3. Passing props to children</h2>
      <p>
        Pass the current state to components that need to read it.
        Pass the setter function to components that need to update it.
      </p>
      <CodeExample title="Props flow" code={examples.passingProps} />
    </section>

    <section className="m11-card">
      <h2>4. Adding items</h2>
      <p>
        Use a functional state update and spread the previous array
        to preserve existing items.
      </p>
      <CodeExample title="Adding a product" code={examples.addItems} />
    </section>

    <section className="m11-card">
      <h2>5. Removing items</h2>
      <p>
        Use filter() to create a new array without the selected item.
      </p>
      <CodeExample title="Removing by ID" code={examples.removeItems} />
    </section>

    <section className="m11-card">
      <h2>6. Calculating totals</h2>
      <p>
        reduce() combines all product prices into one total.
      </p>
      <CodeExample title="Total price" code={examples.total} />
    </section>

    <section className="m11-card">
      <h2>7. Conditional and list rendering</h2>
      <CodeExample title="Cart rendering" code={examples.render} />
    </section>

    <section className="m11-card">
      <h2>8. Common mistakes</h2>
      <ul>
        <li>Keeping separate copies of shared state in siblings.</li>
        <li>Forgetting to pass props from the parent.</li>
        <li>Rendering a component inside itself accidentally.</li>
        <li>Mutating the existing state array directly.</li>
        <li>Using an index instead of a stable ID for removal.</li>
        <li>Forgetting to pass an argument through an event callback.</li>
        <li>Using duplicate IDs for list items.</li>
      </ul>
    </section>

    <section className="m11-card">
      <h2>9. Interview questions</h2>
      <ol>
        <li>What is lifting state up in React?</li>
        <li>When should state be lifted to a parent?</li>
        <li>How does a child communicate with its parent?</li>
        <li>Can sibling components directly share their local state?</li>
        <li>Why should state arrays be updated immutably?</li>
        <li>What is the purpose of filter()?</li>
        <li>What is the purpose of reduce()?</li>
        <li>Why are unique keys important in React lists?</li>
      </ol>
    </section>

    <footer className="m11-footer">
      <h2>Module 11 completed</h2>
      <p>Shared state · Props · Callbacks · Arrays · Objects · Cart totals</p>
    </footer>
  </main>
);

export default Module11Revision;
