
import React from "react";
import "./Module08Revision.css";

const examples = {
  controlled: String.raw`const [email, setEmail] = useState("");

<input
  type="email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>`,

  multiple: String.raw`const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");`,

  object: String.raw`const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: ""
});

setFormData((prev) => ({
  ...prev,
  email: event.target.value
}));`,

  handler: String.raw`const handleChange = (event) => {
  const { name, value } = event.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};

<input
  name="email"
  value={formData.email}
  onChange={handleChange}
/>`,

  submit: String.raw`const handleSubmit = (event) => {
  event.preventDefault();

  if (!formData.name || !formData.email || !formData.password) {
    setMessage("Please fill in all fields.");
    return;
  }

  setMessage("Registration successful!");
};`,

  reset: String.raw`const handleReset = () => {
  setFormData({
    name: "",
    email: "",
    password: ""
  });

  setMessage("");
};`,

  complete: String.raw`import React, { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setMessage("Please fill in all fields.");
      return;
    }

    setMessage("Registration successful!");
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      password: ""
    });
    setMessage("");
  };

  return (
    <>
      <h1>Developer Registration</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />

        <button type="submit">Register</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </form>

      {message && <p>{message}</p>}

      <h2>Registration Preview</h2>
      <p>Name: {formData.name}</p>
      <p>Email: {formData.email}</p>
    </>
  );
};

export default App;`
};

const CodeExample = ({ code }) => (
  <pre className="m08-code">
    <code>{code}</code>
  </pre>
);

const Module08Revision = () => {
  return (
    <main className="m08-container">
      <header className="m08-header">
        <p>REACT.JS LAB • MODULE 08</p>
        <h1>Forms and Controlled Inputs</h1>
        <p>
          Revision notes covering controlled inputs, object state,
          reusable handlers, submission, validation and reset.
        </p>
        <strong>Milestones completed: 5 / 5</strong>
      </header>

      <section className="m08-section">
        <h2>1. Understanding HTML forms in React</h2>
        <p>
          Forms collect user information. React can manage the
          input values through component state.
        </p>
        <p>
          A controlled input gets its displayed value from React
          state and updates that state through onChange.
        </p>
        <CodeExample code={examples.controlled} />
      </section>

      <section className="m08-section">
        <h2>2. Controlled inputs with useState</h2>
        <p>
          Each input can have its own state variable and setter.
          The value and onChange properties connect the input
          to React state.
        </p>
        <CodeExample code={examples.multiple} />
        <ul>
          <li>text: ordinary text input</li>
          <li>email: email input</li>
          <li>password: masks typed characters</li>
        </ul>
      </section>

      <section className="m08-section">
        <h2>3. Handling multiple form fields</h2>
        <p>
          Instead of separate state variables, multiple fields
          can be stored in one object.
        </p>
        <CodeExample code={examples.object} />

        <h3>Reusable handleChange</h3>
        <p>
          event.target gives the input element. Its name identifies
          the object property and its value contains the entered data.
        </p>
        <CodeExample code={examples.handler} />

        <p>
          The spread operator preserves existing fields.
          Computed property syntax [name] selects the property
          dynamically.
        </p>
      </section>

      <section className="m08-section">
        <h2>4. Form submission and validation</h2>
        <p>
          onSubmit handles form submission. preventDefault prevents
          the browser's default page reload.
        </p>
        <CodeExample code={examples.submit} />
        <p>
          Basic validation checks whether required fields contain
          values. This is not a replacement for server-side validation.
        </p>
      </section>

      <section className="m08-section">
        <h2>5. Practical Developer Registration Form</h2>
        <p>
          The final application combines controlled inputs, object
          state, reusable handlers, validation, submission and reset.
        </p>
        <CodeExample code={examples.complete} />

        <h3>Reset functionality</h3>
        <CodeExample code={examples.reset} />
      </section>

      <section className="m08-section">
        <h2>Common mistakes</h2>
        <ul>
          <li>Using an undefined variable instead of formData.field.</li>
          <li>Forgetting value or onChange on a controlled input.</li>
          <li>Forgetting the name attribute with a reusable handler.</li>
          <li>Forgetting ...prev when updating one object property.</li>
          <li>Forgetting event.preventDefault() in form submission.</li>
          <li>Using a submit button for a reset action.</li>
          <li>Displaying passwords in the form preview.</li>
        </ul>
      </section>

      <section className="m08-section">
        <h2>Interview questions</h2>
        <ol>
          <li>What is a controlled component?</li>
          <li>What is the difference between value and onChange?</li>
          <li>What does event.target.value return?</li>
          <li>Why do we use the name attribute?</li>
          <li>Why is the spread operator used in formData updates?</li>
          <li>What does event.preventDefault() do?</li>
          <li>How do you validate form fields before submission?</li>
          <li>Why should passwords not be logged or displayed?</li>
        </ol>
      </section>

      <footer className="m08-footer">
        <strong>Module 08 completed — 5/5 milestones.</strong>
        <p>Next: Module 09 — useEffect and Side Effects.</p>
      </footer>
    </main>
  );
};

export default Module08Revision;
