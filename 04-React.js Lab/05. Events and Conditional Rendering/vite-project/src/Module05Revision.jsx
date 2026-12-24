
import "./Module05Revision.css";

const examples = {
  click: String.raw`const App = () => {
  const handleClick = () => {
    alert("Button Clicked!");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
};

export default App;`,

  multipleActions: String.raw`const handleClick = () => {
  console.log("Button clicked");
  alert("Welcome!");
};`,

  arguments: String.raw`const handleWelcome = (name) => {
  alert("Welcome " + name);
};

<button onClick={() => handleWelcome("Rudra")}>
  Welcome Rudra
</button>

<button onClick={() => handleWelcome("React Developer")}>
  Welcome React Developer
</button>`,

  event: String.raw`const handleClick = (event) => {
  console.log(event);
  console.log(event.target);
  console.log(event.currentTarget);
};

<button onClick={handleClick}>
  Click Me
</button>`,

  ternary: String.raw`const isLoggedIn = true;

return (
  <div>
    {isLoggedIn ? (
      <h2>Welcome Back!</h2>
    ) : (
      <h2>Please Login</h2>
    )}
  </div>
);`,

  login: String.raw`import { useState } from "react";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      <h2>Developer Access Dashboard</h2>

      {isLoggedIn ? (
        <p>Welcome Back, Developer!</p>
      ) : (
        <p>Please Login First!</p>
      )}

      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
};

export default App;`
};

const CodeExample = ({ code }) => (
  <pre className="m05-code">
    <code>{code}</code>
  </pre>
);

const Module05Revision = () => {
  return (
    <main className="m05-container">

      <header className="m05-header">
        <p>REACT.JS LAB · MODULE 05</p>
        <h1>Events and Conditional Rendering</h1>
        <p>
          Complete revision notes, syntax examples and practical implementation.
        </p>
      </header>

      <section className="m05-section">
        <h2>1. What are Events in React?</h2>
        <p>
          Events are actions performed by users that React can respond to.
        </p>
        <ul>
          <li>Clicking a button</li>
          <li>Typing in an input field</li>
          <li>Submitting a form</li>
          <li>Moving the mouse over an element</li>
        </ul>
        <p>Common React event handlers:</p>
        <ul>
          <li><code>onClick</code> — click event</li>
          <li><code>onChange</code> — value change event</li>
          <li><code>onSubmit</code> — form submission event</li>
          <li><code>onMouseOver</code> — mouse hover event</li>
        </ul>
      </section>

      <section className="m05-section">
        <h2>2. Handling Click Events</h2>
        <p>
          The onClick event executes a function when a user clicks an element.
        </p>
        <CodeExample code={examples.click} />

        <h3>Important distinction</h3>
        <p>Correct: pass the function reference.</p>
        <pre className="m05-code">
          <code>{`<button onClick={handleClick}>Click</button>`}</code>
        </pre>

        <p>Avoid calling the function immediately during rendering.</p>
        <pre className="m05-code">
          <code>{`<button onClick={handleClick()}>Click</button>`}</code>
        </pre>
      </section>

      <section className="m05-section">
        <h2>3. Event Handlers and Functions</h2>
        <p>
          An event handler is a function that executes in response to an event.
          A function can contain multiple JavaScript statements.
        </p>
        <CodeExample code={examples.multipleActions} />
      </section>

      <section className="m05-section">
        <h2>4. Passing Arguments to Event Handlers</h2>
        <p>
          Use an arrow function when you need to pass arguments to an event handler.
        </p>
        <CodeExample code={examples.arguments} />

        <div className="m05-tip">
          <strong>Remember:</strong>
          <p>
            <code>onClick={"{handleWelcome('Rudra')}"}</code> calls the function
            immediately during rendering.
          </p>
          <p>
            <code>onClick={"{() => handleWelcome('Rudra')}"}</code> waits for
            the click event.
          </p>
        </div>
      </section>

      <section className="m05-section">
        <h2>5. Event Object</h2>
        <p>
          React passes an event object to the event handler. It contains
          information about the event.
        </p>
        <CodeExample code={examples.event} />

        <h3>Important event properties</h3>
        <ul>
          <li><code>event</code> — event information</li>
          <li><code>event.target</code> — element that triggered the event</li>
          <li><code>event.currentTarget</code> — element where the handler is registered</li>
        </ul>
      </section>

      <section className="m05-section">
        <h2>6. Conditional Rendering</h2>
        <p>
          Conditional rendering means displaying different UI depending
          on a condition.
        </p>

        <h3>Using if-else</h3>
        <pre className="m05-code">
          <code>{`if (isLoggedIn) {
  return <h2>Welcome Back!</h2>;
} else {
  return <h2>Please Login</h2>;
}`}</code>
        </pre>

        <h3>Using the ternary operator</h3>
        <p>
          Syntax: condition ? expressionIfTrue : expressionIfFalse
        </p>
        <CodeExample code={examples.ternary} />
      </section>

      <section className="m05-section">
        <h2>7. Introduction to useState</h2>
        <p>
          A normal JavaScript variable changing does not guarantee that
          React will re-render the component.
        </p>
        <p>
          useState provides state values and a setter function. Calling the
          setter schedules a React update.
        </p>

        <pre className="m05-code">
          <code>{`import { useState } from "react";

const [isLoggedIn, setIsLoggedIn] = useState(false);`}</code>
        </pre>

        <ul>
          <li><code>isLoggedIn</code> — current state value</li>
          <li><code>setIsLoggedIn</code> — updates the state</li>
          <li><code>false</code> — initial state value</li>
        </ul>

        <div className="m05-tip">
          <strong>Important distinction:</strong>
          State does not directly manipulate the DOM. React uses the updated
          state to determine what UI should be rendered.
          Detailed useState concepts are covered in Module 07.
        </div>
      </section>

      <section className="m05-section">
        <h2>8. Practical: Developer Login Dashboard</h2>
        <p>
          This application combines event handlers, state and conditional rendering.
        </p>
        <CodeExample code={examples.login} />

        <h3>Application behaviour</h3>
        <ul>
          <li>Initial state is false: Login First message appears.</li>
          <li>Click Login: state changes to true.</li>
          <li>Welcome message appears.</li>
          <li>Click Logout: state changes back to false.</li>
          <li>Login First message appears again.</li>
        </ul>
      </section>

      <section className="m05-section">
        <h2>9. Common Mistakes</h2>
        <ul>
          <li>Calling an event handler immediately instead of passing its reference.</li>
          <li>Returning JSX from an event handler and expecting it to appear automatically.</li>
          <li>Forgetting to use an arrow function when passing arguments.</li>
          <li>Confusing event.target with event.currentTarget.</li>
          <li>Expecting a normal variable update to trigger a React render.</li>
          <li>Using state without calling its setter function.</li>
          <li>Writing conditional expressions incorrectly inside JSX.</li>
        </ul>
      </section>

      <section className="m05-section">
        <h2>10. Interview Questions</h2>
        <ol>
          <li>What are events in React?</li>
          <li>What is an event handler?</li>
          <li>How does onClick work?</li>
          <li>What is the difference between onClick={"{handleClick}"} and onClick={"{handleClick()}"}?</li>
          <li>How do you pass arguments to an event handler?</li>
          <li>What is the React event object?</li>
          <li>What is the difference between target and currentTarget?</li>
          <li>What is conditional rendering?</li>
          <li>What is the ternary operator?</li>
          <li>Why doesn't changing a normal variable automatically update the UI?</li>
          <li>What is the purpose of useState?</li>
        </ol>
      </section>

      <footer className="m05-footer">
        <h2>Module 05 Completed</h2>
        <p>Events and Conditional Rendering · 5/5 Milestones</p>
        <p>Next Module: Lists and Keys</p>
      </footer>

    </main>
  );
};

export default Module05Revision;
