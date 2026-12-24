
import React from "react";
import "./Module13Revision.css";

const snippets = {
  createContext: `// UserContext.jsx
import { createContext } from "react";

const UserContext = createContext();

export default UserContext;`,

  provider: `// App.jsx
import { useState } from "react";
import UserContext from "./context/UserContext";
import { Dashboard } from "./components/Dashboard";

const App = () => {
  const [theme, setTheme] = useState("light");

  const userData = {
    username: "Rudra",
    theme,
    setTheme
  };

  return (
    <UserContext.Provider value={userData}>
      <Dashboard />
    </UserContext.Provider>
  );
};

export default App;`,

  consume: `// Profile.jsx
import { useContext } from "react";
import UserContext from "../context/UserContext";

export const Profile = () => {
  const context = useContext(UserContext);

  return (
    <>
      <h1>Hello: {context.username}</h1>
      <p>Current theme: {context.theme}</p>

      <button
        onClick={() =>
          context.setTheme(
            context.theme === "light" ? "dark" : "light"
          )
        }
      >
        Change Theme
      </button>
    </>
  );
};`,

  dashboard: `// Dashboard.jsx
import { Profile } from "./Profile";

export const Dashboard = () => {
  return (
    <>
      <h2>Dashboard</h2>
      <Profile />
    </>
  );
};`,

  destructuring: `// Alternative to context.username
const { username, theme, setTheme } =
  useContext(UserContext);

// Now use:
// username
// theme
// setTheme("dark")`
};

const RevisionCard = ({ title, children }) => (
  <section className="m13-card">
    <h2>{title}</h2>
    {children}
  </section>
);

const CodeExample = ({ code }) => (
  <pre className="m13-code">
    <code>{code}</code>
  </pre>
);

export default function Module13Revision() {
  return (
    <main className="m13-page">
      <header className="m13-header">
        <p>FULL STACK ENGINEERING LAB · REACT.JS</p>
        <h1>Module 13: Context API</h1>
        <p>Share data across components without prop drilling.</p>
        <span className="m13-badge">Completed · 5/5</span>
      </header>

      <RevisionCard title="1. What is Prop Drilling?">
        <p>
          Prop drilling happens when data is passed through
          intermediate components only to reach a deeply nested
          component.
        </p>
        <div className="m13-tree">
          <div>App — owns username</div>
          <div>↓ passes username</div>
          <div>Dashboard — forwards username</div>
          <div>↓ passes username</div>
          <div>Profile — needs username</div>
        </div>
        <p className="m13-note">
          Context API helps avoid manually forwarding props through
          every intermediate component.
        </p>
      </RevisionCard>

      <RevisionCard title="2. Create Context">
        <p>
          <code>createContext()</code> creates a Context object.
        </p>
        <CodeExample code={snippets.createContext} />
      </RevisionCard>

      <RevisionCard title="3. Provide Shared Data">
        <p>
          The Provider makes its value available to descendant
          components.
        </p>
        <CodeExample code={snippets.provider} />
        <p className="m13-note">
          The Provider value can be a string, object, array, or other
          JavaScript value.
        </p>
      </RevisionCard>

      <RevisionCard title="4. Read Context with useContext">
        <p>
          <code>useContext(UserContext)</code> reads the nearest
          matching Provider value.
        </p>
        <CodeExample code={snippets.consume} />
      </RevisionCard>

      <RevisionCard title="5. Destructuring Context">
        <p>
          If Context provides an object, you can extract its
          properties directly.
        </p>
        <CodeExample code={snippets.destructuring} />
      </RevisionCard>

      <RevisionCard title="6. Component Flow">
        <div className="m13-tree">
          <div>App</div>
          <div>↓ UserContext.Provider</div>
          <div>Dashboard</div>
          <div>↓</div>
          <div>Profile</div>
          <div>↓ useContext(UserContext)</div>
          <div>Username + Theme + setTheme</div>
        </div>
      </RevisionCard>

      <RevisionCard title="7. Context API vs Props">
        <div className="m13-table-wrap">
          <table className="m13-table">
            <thead>
              <tr>
                <th>Props</th>
                <th>Context API</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Passed by parent</td>
                <td>Read from Provider</td>
              </tr>
              <tr>
                <td>Explicit forwarding</td>
                <td>No intermediate forwarding needed</td>
              </tr>
              <tr>
                <td>Good for component-specific data</td>
                <td>Useful for shared application data</td>
              </tr>
            </tbody>
          </table>
        </div>
      </RevisionCard>

      <RevisionCard title="8. Common Mistakes">
        <ul>
          <li>Forgetting to wrap components in the Provider.</li>
          <li>Importing the wrong Context file or path.</li>
          <li>Using a different Context object in Provider and consumer.</li>
          <li>Expecting Context to work outside its Provider.</li>
          <li>Updating shared state without using its setter.</li>
        </ul>
      </RevisionCard>

      <RevisionCard title="9. Interview Questions">
        <ol>
          <li>What is prop drilling?</li>
          <li>What is Context API in React?</li>
          <li>What does createContext() do?</li>
          <li>What is the purpose of a Provider?</li>
          <li>How does useContext() work?</li>
          <li>Can Context provide an object?</li>
          <li>When should you use Context API?</li>
        </ol>
      </RevisionCard>

      <footer className="m13-footer">
        <h2>Module 13 Complete</h2>
        <p>Next module: Custom Hooks</p>
      </footer>
    </main>
  );
}
