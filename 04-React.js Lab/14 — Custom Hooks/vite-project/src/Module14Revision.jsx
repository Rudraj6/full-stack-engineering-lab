
import React from "react";
import "./Module14Revision.css";

const examples = {
  basic: `// hooks/useCounter.js
import { useState } from "react";

const useCounter = () => {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(prevCount => prevCount + 1);
  };

  return { count, increase };
};

export default useCounter;`,

  usage: `// components/CounterOne.jsx
import useCounter from "../hooks/useCounter";

const CounterOne = () => {
  const { count, increase } = useCounter();

  return (
    <>
      <h2>Counter: {count}</h2>
      <button onClick={increase}>Increase</button>
    </>
  );
};

export default CounterOne;`,

  documentTitle: `// hooks/useDocumentTitle.js
import { useEffect } from "react";

const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};

export default useDocumentTitle;`,

  windowSize: `// hooks/useWindowSize.js
import { useState, useEffect } from "react";

const useWindowSize = () => {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return size;
};

export default useWindowSize;`,

  dashboard: `// components/Dashboard.jsx
import useCounter from "../hooks/useCounter";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useWindowSize from "../hooks/useWindowSize";

const Dashboard = () => {
  const { count, increase } = useCounter();
  const { width, height } = useWindowSize();

  useDocumentTitle(\`Dashboard | Count: \${count}\`);

  return (
    <>
      <h1>Custom Hooks Dashboard</h1>
      <h2>Counter: {count}</h2>
      <button onClick={increase}>Increase</button>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </>
  );
};

export default Dashboard;`
};

const CodeExample = ({ title, code }) => (
  <section className="m14-card">
    <h2>{title}</h2>
    <pre className="m14-code">
      <code>{code}</code>
    </pre>
  </section>
);

export default function Module14Revision() {
  return (
    <main className="m14-page">
      <header className="m14-header">
        <p>FULL STACK ENGINEERING LAB · REACT.JS</p>
        <h1>Module 14: Custom Hooks</h1>
        <p>Extract and reuse React logic across components.</p>
        <span className="m14-badge">Completed · 5/5</span>
      </header>

      <section className="m14-card">
        <h2>1. What is a Custom Hook?</h2>
        <p>
          A Custom Hook is a JavaScript function that uses React
          Hooks to package reusable stateful or effect-based logic.
        </p>
        <ul>
          <li>Its name starts with use.</li>
          <li>It can call other React Hooks.</li>
          <li>It can return values, objects, or functions.</li>
          <li>It helps avoid repeating the same logic.</li>
        </ul>
      </section>

      <CodeExample
        title="2. Creating useCounter"
        code={examples.basic}
      />

      <CodeExample
        title="3. Using a Custom Hook"
        code={examples.usage}
      />

      <section className="m14-card">
        <h2>4. Independent State</h2>
        <p>
          If CounterOne and CounterTwo both call useCounter(),
          each receives its own independent count state.
        </p>
        <div className="m14-flow">
          <div>useCounter Hook Logic</div>
          <div className="m14-branches">
            <div>CounterOne: count 2</div>
            <div>CounterTwo: count 0</div>
          </div>
        </div>
      </section>

      <CodeExample
        title="5. Custom Hook with useEffect"
        code={examples.documentTitle}
      />

      <CodeExample
        title="6. Window Resize Hook"
        code={examples.windowSize}
      />

      <CodeExample
        title="7. Complete Dashboard"
        code={examples.dashboard}
      />

      <section className="m14-card">
        <h2>8. Rules of Custom Hooks</h2>
        <ul>
          <li>Call Hooks only at the top level.</li>
          <li>Call Hooks from React components or Custom Hooks.</li>
          <li>Do not call Hooks inside loops or conditions.</li>
          <li>Custom Hook names should begin with use.</li>
          <li>Keep each hook focused on a reusable responsibility.</li>
        </ul>
      </section>

      <section className="m14-card">
        <h2>9. Interview Questions</h2>
        <ol>
          <li>What is a Custom Hook?</li>
          <li>Why must a Custom Hook start with use?</li>
          <li>Can a Custom Hook use useState?</li>
          <li>Do two components share state automatically through a Custom Hook?</li>
          <li>What is the purpose of useEffect cleanup?</li>
          <li>What is the difference between a Custom Hook and a normal function?</li>
        </ol>
      </section>

      <footer className="m14-footer">
        <h2>Module 14 Complete</h2>
        <p>Next: Module 15 — React Router and Mini Application</p>
      </footer>
    </main>
  );
}
