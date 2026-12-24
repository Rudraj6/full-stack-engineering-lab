
import React from "react";
import "./Module09Revision.css";

const CodeExample = ({ title, code }) => (
  <section className="m09-code-section">
    <h3>{title}</h3>
    <pre>
      <code>{code}</code>
    </pre>
  </section>
);

const examples = {
  import: 'import { useEffect } from "react";',

  basic: `useEffect(() => {
  // Side effect code
}, []);`,

  title: `import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    document.title = "My React App";
  }, []);

  return <h1>Hello React</h1>;
};

export default App;`,

  empty: `useEffect(() => {
  console.log("Effect executed");
}, []);`,

  noArray: `useEffect(() => {
  console.log("Effect executed");
});`,

  singleDependency: `useEffect(() => {
  console.log("Name changed:", name);
}, [name]);`,

  multipleDependencies: `useEffect(() => {
  console.log("Name:", name);
  console.log("Role:", role);
}, [name, role]);`,

  cleanup: `useEffect(() => {
  // Start an activity

  return () => {
    // Clean up the activity
  };
}, []);`,

  timer: `useEffect(() => {
  const timer = setInterval(() => {
    console.log("Timer running...");
  }, 1000);

  return () => {
    clearInterval(timer);
    console.log("Timer stopped");
  };
}, []);`,

  dependencyCleanup: `useEffect(() => {
  console.log("Effect started for:", name);

  return () => {
    console.log("Cleanup for:", name);
  };
}, [name]);`,

  eventHandler: `const handleChange = () => {
  setName("Raj");
};

<button onClick={handleChange}>
  Change Name
</button>`,

  titleEffect: `useEffect(() => {
  document.title = name;
}, [name]);`,

  practical: `import { useEffect, useState } from "react";

const App = () => {
  const [name, setName] = useState("Rudra");
  const [role, setRole] = useState("Frontend Developer");

  useEffect(() => {
    document.title = \`\${name} | \${role}\`;
    console.log(\`Profile updated: \${name} | \${role}\`);
  }, [name, role]);

  const handleReset = () => {
    setName("Rudra");
    setRole("Frontend Developer");
  };

  return (
    <>
      <h2>Developer Profile Dashboard</h2>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <input
        type="text"
        value={role}
        onChange={(event) => setRole(event.target.value)}
      />

      <h2>Name: {name}</h2>
      <p>Role: {role}</p>

      <button onClick={handleReset}>Reset</button>
    </>
  );
};

export default App;`,

  incorrectEffect: `useEffect(() => {
  console.log("Rendered");
});`,

  incorrectTimer: `useEffect(() => {
  setInterval(() => {
    console.log("Running");
  }, 1000);
}, []);`
};

const Module09Revision = () => {
  return (
    <main className="m09-container">
      <header className="m09-header">
        <p className="m09-label">REACT.JS LAB · MODULE 09</p>
        <h1>useEffect and Side Effects</h1>
        <p>
          Revision of effects, dependency arrays, cleanup
          functions and lifecycle behavior.
        </p>

        <div className="m09-progress">
          <span>Module progress</span>
          <strong>5 / 5 Milestones Completed</strong>
        </div>
      </header>

      <section className="m09-section">
        <h2>01. Understanding useEffect</h2>

        <p>
          useEffect is a React Hook used to synchronize
          a component with external systems after rendering.
        </p>

        <h3>Examples of side effects</h3>
        <ul>
          <li>Fetching data from an API.</li>
          <li>Starting a timer.</li>
          <li>Adding event listeners.</li>
          <li>Updating the browser document title.</li>
          <li>Connecting to external services.</li>
        </ul>

        <CodeExample title="Import useEffect" code={examples.import} />
        <CodeExample title="Basic syntax" code={examples.basic} />
        <CodeExample
          title="Updating browser title"
          code={examples.title}
        />

        <div className="m09-note">
          <strong>Remember:</strong> React commits the UI
          first. The effect runs after that commit.
        </div>
      </section>

      <section className="m09-section">
        <h2>02. Dependency Array</h2>

        <p>
          The dependency array determines when an effect
          should run again.
        </p>

        <CodeExample
          title="A. Empty dependency array"
          code={examples.empty}
        />
        <p>
          Runs after the initial mount. It does not rerun
          because of ordinary component updates.
        </p>

        <CodeExample
          title="B. Without dependency array"
          code={examples.noArray}
        />
        <p>Runs after every render.</p>

        <CodeExample
          title="C. One dependency"
          code={examples.singleDependency}
        />
        <p>
          Runs after the initial mount and when the name
          dependency changes.
        </p>

        <CodeExample
          title="Multiple dependencies"
          code={examples.multipleDependencies}
        />

        <div className="m09-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Dependency</th>
                <th>Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>[]</td>
                <td>Initial mount</td>
              </tr>
              <tr>
                <td>No array</td>
                <td>Every render</td>
              </tr>
              <tr>
                <td>[name]</td>
                <td>Initial mount and name changes</td>
              </tr>
              <tr>
                <td>[name, role]</td>
                <td>Initial mount and either dependency changes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="m09-section">
        <h2>03. Cleanup Function</h2>

        <p>
          A cleanup function stops or removes an external
          activity created by an effect.
        </p>

        <CodeExample
          title="Cleanup syntax"
          code={examples.cleanup}
        />

        <h3>Timer with cleanup</h3>
        <CodeExample
          title="setInterval and clearInterval"
          code={examples.timer}
        />

        <h3>Cleanup when dependency changes</h3>
        <CodeExample
          title="Effect and cleanup with name"
          code={examples.dependencyCleanup}
        />

        <div className="m09-note">
          <strong>Execution order:</strong>
          <ol>
            <li>Initial effect runs.</li>
            <li>Dependency changes.</li>
            <li>Previous cleanup runs.</li>
            <li>New effect runs with updated values.</li>
          </ol>
        </div>
      </section>

      <section className="m09-section">
        <h2>04. Side Effects and Lifecycle Behavior</h2>

        <p>
          Not every operation belongs inside useEffect.
          Choose the correct place for the operation.
        </p>

        <div className="m09-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Operation</th>
                <th>Where to write it?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Button click state update</td>
                <td>Event handler</td>
              </tr>
              <tr>
                <td>Start a timer</td>
                <td>useEffect</td>
              </tr>
              <tr>
                <td>Update browser title when state changes</td>
                <td>useEffect</td>
              </tr>
              <tr>
                <td>Calculate total from existing state</td>
                <td>During rendering</td>
              </tr>
              <tr>
                <td>Remove an event listener</td>
                <td>Cleanup function</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Event handler</h3>
        <CodeExample
          title="User-triggered state update"
          code={examples.eventHandler}
        />

        <h3>Effect</h3>
        <CodeExample
          title="Synchronizing browser title"
          code={examples.titleEffect}
        />

        <div className="m09-note">
          <strong>Important:</strong> useEffect is for
          synchronizing with external systems. Avoid using
          it for every state update or calculated value.
        </div>

        <h3>React Strict Mode</h3>
        <p>
          In development, Strict Mode may run an additional
          setup and cleanup cycle to help identify effects
          that are not properly cleaned up. This is expected
          development behavior.
        </p>
      </section>

      <section className="m09-section">
        <h2>05. Practical Application</h2>

        <p>
          Developer Profile Dashboard — combines state,
          controlled inputs, useEffect and reset functionality.
        </p>

        <CodeExample
          title="Complete App.jsx"
          code={examples.practical}
        />

        <div className="m09-note">
          <strong>What this application demonstrates:</strong>
          <ul>
            <li>Multiple state variables.</li>
            <li>Controlled inputs.</li>
            <li>Multiple effect dependencies.</li>
            <li>Updating the browser tab title.</li>
            <li>Logging updated profile information.</li>
            <li>Resetting state through an event handler.</li>
          </ul>
        </div>
      </section>

      <section className="m09-section">
        <h2>Common Mistakes</h2>

        <div className="m09-mistake">
          <strong>1. Missing dependency array</strong>
          <CodeExample
            title="Runs after every render"
            code={examples.incorrectEffect}
          />
          <p>
            Without an array, the effect runs after every render.
          </p>
        </div>

        <div className="m09-mistake">
          <strong>2. Forgetting cleanup</strong>
          <CodeExample
            title="Timer without cleanup"
            code={examples.incorrectTimer}
          />
          <p>
            A repeating timer can continue running after
            the component is removed.
          </p>
        </div>

        <div className="m09-mistake">
          <strong>3. Putting user actions inside useEffect</strong>
          <p>
            A button click that directly updates state should
            normally use an event handler.
          </p>
        </div>

        <div className="m09-mistake">
          <strong>4. Forgetting dependencies</strong>
          <p>
            Effects should declare the reactive values they
            read. Missing dependencies can cause stale values.
          </p>
        </div>
      </section>

      <section className="m09-section">
        <h2>Interview Questions</h2>

        <div className="m09-question">
          <strong>1. What is useEffect?</strong>
          <p>
            A React Hook used to synchronize a component
            with external systems.
          </p>
        </div>

        <div className="m09-question">
          <strong>2. What is a side effect?</strong>
          <p>
            An operation outside the normal rendering process,
            such as a timer or browser title update.
          </p>
        </div>

        <div className="m09-question">
          <strong>3. What does an empty dependency array mean?</strong>
          <p>
            The effect runs after the initial mount and does
            not rerun on ordinary updates.
          </p>
        </div>

        <div className="m09-question">
          <strong>4. What happens without a dependency array?</strong>
          <p>The effect runs after every render.</p>
        </div>

        <div className="m09-question">
          <strong>5. What is a cleanup function?</strong>
          <p>
            A function returned from an effect to clean up
            the previous effect's external activity.
          </p>
        </div>

        <div className="m09-question">
          <strong>6. When does cleanup execute?</strong>
          <p>
            Before an effect reruns due to dependency changes
            and when the component unmounts.
          </p>
        </div>

        <div className="m09-question">
          <strong>7. Can useEffect update state?</strong>
          <p>
            Yes, but state updates inside effects should serve
            a genuine synchronization requirement and avoid
            unnecessary render loops.
          </p>
        </div>

        <div className="m09-question">
          <strong>8. Should every calculation use useEffect?</strong>
          <p>
            No. Values derived from existing props or state
            should usually be calculated during rendering.
          </p>
        </div>
      </section>

      <footer className="m09-footer">
        <h2>Module 09 Completed</h2>
        <p>useEffect and Side Effects</p>
        <strong>5 / 5 Milestones</strong>
        <p>Next: Module 10 — API Fetching and Loading/Error States</p>
      </footer>
    </main>
  );
};

export default Module09Revision;
