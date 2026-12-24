
import React from "react";
import "./Module07Revision.css";

const examples = {
  basic: String.raw`import { useState } from "react";

const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Increase
</button>`,

  functional: String.raw`setCount((prevCount) => prevCount + 1);

// Multiple updates:
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);`,

  multiple: String.raw`const [name, setName] = useState("Rudra");
const [age, setAge] = useState(21);
const [isAvailable, setIsAvailable] = useState(true);

setName("React Developer");
setAge((prev) => prev + 1);
setIsAvailable((prev) => !prev);`,

  object: String.raw`const [developer, setDeveloper] = useState({
  name: "Rudra",
  age: 21,
  role: "Frontend Developer"
});

setDeveloper((prev) => ({
  ...prev,
  role: "Full Stack Developer"
}));`,

  array: String.raw`const [skills, setSkills] = useState([
  "HTML",
  "CSS",
  "JavaScript"
]);

// Add an item
setSkills((prev) => [...prev, "React"]);

// Remove an item
setSkills((prev) =>
  prev.filter((skill) => skill !== "CSS")
);`,

  taskManager: String.raw`const [tasks, setTasks] = useState([
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Practice JavaScript", completed: true }
]);

// Mark completed
const markCompleted = (id) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, completed: true }
        : task
    )
  );
};

// Delete task
const deleteTask = (id) => {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
};

// Count completed tasks
const completedTasks = tasks.filter(
  (task) => task.completed
).length;`
};

const CodeExample = ({ code }) => (
  <pre className="m07-code">
    <code>{code}</code>
  </pre>
);

const Module07Revision = () => {
  return (
    <main className="m07-container">
      <header className="m07-header">
        <p className="m07-eyebrow">REACT.JS LAB • MODULE 07</p>
        <h1>useState and State Updates</h1>
        <p>
          A practical revision guide covering state, updates,
          objects, arrays and an interactive Task Manager.
        </p>
        <div className="m07-progress">
          <span>Milestones completed</span>
          <strong>5 / 5</strong>
        </div>
      </header>

      <section className="m07-section">
        <h2>1. Understanding State and useState</h2>
        <p>
          State is data managed by a React component. When state
          changes through its setter function, React schedules
          a re-render so the UI can display the updated value.
        </p>
        <p>
          <strong>Syntax:</strong> The first value is the current
          state; the second is its setter function.
        </p>
        <CodeExample code={examples.basic} />
      </section>

      <section className="m07-section">
        <h2>2. Updating State Correctly</h2>
        <p>
          A direct update uses the current value. A functional
          update receives the previous state and calculates
          the next value from it.
        </p>
        <p>
          Use functional updates when the next value depends
          on the previous value, especially for multiple queued
          updates.
        </p>
        <CodeExample code={examples.functional} />
      </section>

      <section className="m07-section">
        <h2>3. Managing Multiple State Variables</h2>
        <p>
          A component can manage multiple independent pieces
          of state. Each one has its own setter.
        </p>
        <CodeExample code={examples.multiple} />
        <p>
          A boolean can be toggled with the previous value:
          <code> !prev</code>.
        </p>
      </section>

      <section className="m07-section">
        <h2>4. Updating Objects and Arrays in State</h2>
        <h3>Updating an object</h3>
        <p>
          State objects should be updated immutably. The spread
          operator copies existing properties, and the new
          property value overrides the old one.
        </p>
        <CodeExample code={examples.object} />

        <h3>Updating an array</h3>
        <p>
          Use a new array rather than modifying the existing
          state array directly.
        </p>
        <CodeExample code={examples.array} />
      </section>

      <section className="m07-section">
        <h2>5. Practical Application — Task Manager</h2>
        <p>
          This practical combines state, object updates, array
          operations, event handlers and derived counts.
        </p>
        <CodeExample code={examples.taskManager} />
        <h3>How the operations work</h3>
        <ul>
          <li><strong>map()</strong> creates an updated task array.</li>
          <li><strong>filter()</strong> removes a matching task.</li>
          <li><strong>spread (...)</strong> preserves existing object properties.</li>
          <li><strong>length</strong> counts the resulting array items.</li>
        </ul>
      </section>

      <section className="m07-section">
        <h2>Common mistakes</h2>
        <ul>
          <li>Changing a state variable directly instead of using its setter.</li>
          <li>Mutating an object or array already stored in state.</li>
          <li>Using a direct update when several updates depend on previous state.</li>
          <li>Forgetting to pass an ID to an event handler.</li>
          <li>Expecting React to render a boolean value as visible text.</li>
          <li>Forgetting to return the updated object from a map callback.</li>
        </ul>
      </section>

      <section className="m07-section">
        <h2>Interview revision</h2>
        <ol>
          <li>What is state in React?</li>
          <li>What does useState return?</li>
          <li>Why should state not be mutated directly?</li>
          <li>When should you use a functional state update?</li>
          <li>How do you update one property of an object in state?</li>
          <li>How do you add and remove items from an array in state?</li>
          <li>What causes a component to re-render after a state update?</li>
        </ol>
      </section>

      <footer className="m07-footer">
        <strong>Module 07 completed — 5/5 milestones.</strong>
        <p>Next: Module 08 — Forms and Controlled Inputs.</p>
      </footer>
    </main>
  );
};

export default Module07Revision;
