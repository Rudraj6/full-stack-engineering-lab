
import { useRef, useState } from "react";
import "./Module12Revision.css";

const CodeExample = ({ title, code }) => (
  <section className="m12-code-section">
    <h3>{title}</h3>
    <pre><code>{code}</code></pre>
  </section>
);

const examples = {
  basic: `import { useRef } from "react";

const App = () => {
  const countRef = useRef(0);

  console.log(countRef.current);

  return <h1>useRef Example</h1>;
};

export default App;`,

  update: `const countRef = useRef(0);

const handleClick = () => {
  countRef.current = countRef.current + 1;
  console.log(countRef.current);
};`,

  dom: `const inputRef = useRef(null);

const focusInput = () => {
  inputRef.current.focus();
};

return (
  <>
    <input ref={inputRef} placeholder="Enter name" />
    <button onClick={focusInput}>Focus Input</button>
  </>
);`,

  state: `const [count, setCount] = useState(0);

const increaseCount = () => {
  setCount((prev) => prev + 1);
};`,

  comparison: `// useState
const [count, setCount] = useState(0);
setCount((prev) => prev + 1);

// useRef
const countRef = useRef(0);
countRef.current += 1;`,

  combined: `import { useRef, useState } from "react";

const App = () => {
  const inputRef = useRef(null);
  const clickCount = useRef(0);
  const [name, setName] = useState("");

  const focusInput = () => {
    inputRef.current.focus();
  };

  const handleClick = () => {
    clickCount.current += 1;
    console.log(clickCount.current);
  };

  return (
    <>
      <h1>Developer Focus Tracker</h1>

      <input
        ref={inputRef}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <p>Your name: {name}</p>

      <button onClick={focusInput}>Focus Input</button>
      <button onClick={handleClick}>Track Click</button>
    </>
  );
};

export default App;`
};

const Module12Revision = () => (
  <main className="m12-revision">
    <header className="m12-header">
      <p>REACT.JS LAB · MODULE 12</p>
      <h1>useRef and DOM References</h1>
      <p>Remember values and access DOM elements without triggering renders.</p>
    </header>

    <section className="m12-card">
      <h2>1. What is useRef?</h2>
      <p>
        useRef is a React Hook that stores a value between renders.
        Updating its current property does not trigger a re-render.
      </p>
      <CodeExample title="Basic syntax" code={examples.basic} />
    </section>

    <section className="m12-card">
      <h2>2. Initial value and current</h2>
      <ul>
        <li>The argument passed to useRef is its initial value.</li>
        <li>The stored value is accessed through ref.current.</li>
        <li>The initial value can be a number, string, object or null.</li>
        <li>For a DOM element, we commonly start with null.</li>
      </ul>
      <CodeExample title="Updating a ref" code={examples.update} />
    </section>

    <section className="m12-card">
      <h2>3. Accessing DOM elements</h2>
      <p>
        Attach a ref to an input to access the actual DOM element.
        You can then call methods such as focus().
      </p>
      <CodeExample title="Focus an input" code={examples.dom} />
    </section>

    <section className="m12-card">
      <h2>4. useRef vs useState</h2>
      <div className="m12-table-wrap">
        <table>
          <thead>
            <tr><th>useState</th><th>useRef</th></tr>
          </thead>
          <tbody>
            <tr><td>Stores UI state</td><td>Stores a persistent value or DOM reference</td></tr>
            <tr><td>Updated using setter</td><td>Updated using .current</td></tr>
            <tr><td>Triggers re-render</td><td>Does not trigger re-render</td></tr>
            <tr><td>Used for visible counters</td><td>Used for focus and timer IDs</td></tr>
          </tbody>
        </table>
      </div>
      <CodeExample title="Comparison" code={examples.comparison} />
    </section>

    <section className="m12-card">
      <h2>5. Practical application</h2>
      <p>
        This combines DOM access, ref-based click tracking and
        controlled input state.
      </p>
      <CodeExample title="Developer Focus Tracker" code={examples.combined} />
    </section>

    <section className="m12-card">
      <h2>6. Common mistakes</h2>
      <ul>
        <li>Using ref.current when the ref is still null.</li>
        <li>Forgetting to attach the ref to the DOM element.</li>
        <li>Expecting a ref update to refresh visible UI.</li>
        <li>Using useRef instead of useState for visible state.</li>
        <li>Forgetting .current when reading or updating a ref.</li>
      </ul>
    </section>

    <section className="m12-card">
      <h2>7. Interview questions</h2>
      <ol>
        <li>What is useRef in React?</li>
        <li>What is the purpose of the current property?</li>
        <li>Does changing ref.current cause a re-render?</li>
        <li>How can useRef access a DOM element?</li>
        <li>What are common use cases of useRef?</li>
        <li>What is the difference between useRef and useState?</li>
      </ol>
    </section>

    <footer className="m12-footer">
      <h2>Module 12 completed</h2>
      <p>useRef · DOM access · current · Persistent values · useState comparison</p>
    </footer>
  </main>
);

export default Module12Revision;
