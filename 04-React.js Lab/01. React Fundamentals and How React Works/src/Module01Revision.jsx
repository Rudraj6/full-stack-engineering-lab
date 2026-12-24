
import "./Module01Revision.css";

const topics = [
  {
    title: "1. What is React.js?",
    explanation:
      "React.js is a JavaScript library used to build user interfaces. It helps developers create reusable UI components and describe how the interface should look.",
    points: [
      "React is a JavaScript library, not a programming language.",
      "It is mainly used for building user interfaces.",
      "It follows a component-based architecture.",
      "It uses JSX to describe UI."
    ],
    code: `function Welcome() {
  return <h1>Hello, React!</h1>;
}

export default Welcome;`
  },
  {
    title: "2. Why do we use React.js?",
    explanation:
      "React helps organize an application into reusable components. Instead of manually updating every part of the page, developers describe the UI and React manages rendering.",
    points: [
      "Reusability: create a component once and use it in different places.",
      "Maintainability: divide a large interface into smaller parts.",
      "Declarative UI: describe what the UI should display.",
      "State-driven updates: React can update the UI when state changes."
    ],
    code: `function Navbar() {
  return <h2>OAKsphere</h2>;
}

function Footer() {
  return <p>All rights reserved.</p>;
}`
  },
  {
    title: "3. Traditional DOM vs React",
    explanation:
      "Traditional DOM programming often involves manually selecting and changing HTML elements. React uses a declarative approach: you describe the UI, and React handles the DOM updates.",
    points: [
      "Traditional DOM: commonly uses document.getElementById().",
      "Traditional DOM: can use addEventListener() to handle events.",
      "React: describes UI using JSX.",
      "Changing an ordinary JavaScript variable does not automatically trigger a React re-render."
    ],
    code: `// Traditional DOM
const heading = document.getElementById("title");
heading.textContent = "Updated Title";

// React component
function App() {
  return <h1>Updated Title</h1>;
}`
  },
  {
    title: "4. How React works internally",
    explanation:
      "A React component describes the UI. React evaluates the component, compares the new UI description with the previous one, and commits the necessary changes to the browser DOM.",
    points: [
      "A component returns a description of the UI using JSX.",
      "React creates and evaluates React elements from that description.",
      "Reconciliation determines what needs to change.",
      "React commits the required DOM updates.",
      "Vite provides the development server and tooling for this project."
    ],
    code: `function App() {
  return (
    <div>
      <h1>OAKsphere</h1>
      <p>Find your dream job.</p>
    </div>
  );
}`
  },
  {
    title: "5. Component-based architecture",
    explanation:
      "A component is a reusable part of the user interface. A page can be divided into smaller components, each responsible for a particular part of the UI.",
    points: [
      "Component names should start with an uppercase letter.",
      "A functional component is a JavaScript function that returns JSX.",
      "Use a component in JSX with syntax such as <Navbar />.",
      "The main App component can combine and render child components.",
      "Components can be placed in separate files and imported where needed."
    ],
    code: `function Navbar() {
  return <h2>OAKsphere</h2>;
}

function Hero() {
  return <h1>Find Your Dream Job</h1>;
}

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;`
  }
];

const keyTerms = [
  {
    term: "React",
    meaning: "A JavaScript library for building user interfaces."
  },
  {
    term: "DOM",
    meaning: "Document Object Model; a representation of the webpage that JavaScript can interact with."
  },
  {
    term: "JSX",
    meaning: "A syntax extension that lets you write HTML-like markup inside JavaScript."
  },
  {
    term: "Component",
    meaning: "A reusable piece of a user interface."
  },
  {
    term: "Declarative programming",
    meaning: "Describing what the UI should look like."
  },
  {
    term: "Imperative programming",
    meaning: "Specifying the steps needed to change something."
  },
  {
    term: "Reconciliation",
    meaning: "The process React uses to determine what UI changes are needed."
  },
  {
    term: "Vite",
    meaning: "A frontend development tool that provides a development server and build tooling."
  }
];

const interviewQuestions = [
  {
    question: "What is React?",
    answer:
      "React is a JavaScript library used to build user interfaces using reusable components."
  },
  {
    question: "Is React a framework or a library?",
    answer:
      "React is a JavaScript library."
  },
  {
    question: "What is a component?",
    answer:
      "A component is a reusable and independent part of a user interface."
  },
  {
    question: "What is the difference between declarative and imperative programming?",
    answer:
      "Declarative programming describes what should happen. Imperative programming describes the steps to make it happen."
  },
  {
    question: "Why doesn't changing a normal variable update the React UI?",
    answer:
      "Changing a normal variable does not tell React to render the component again. State, covered in a later module, is used for state-driven updates."
  },
  {
    question: "What is the purpose of the App component?",
    answer:
      "The App component commonly acts as the main component that brings together and renders other components."
  }
];

function TopicCard({ topic }) {
  return (
    <section className="revision-card">
      <h2>{topic.title}</h2>
      <p>{topic.explanation}</p>

      <h3>Important points</h3>
      <ul>
        {topic.points.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>

      <h3>Code example</h3>
      <pre>
        <code>{topic.code}</code>
      </pre>
    </section>
  );
}

function Module01Revision() {
  return (
    <main className="revision-page">
      <header className="revision-header">
        <p className="revision-label">FULL STACK ENGINEERING LAB</p>
        <h1>React.js — Module 01</h1>
        <h2>React Fundamentals and How React Works</h2>
        <p>
          Complete revision notes, important concepts,
          code examples and interview questions.
        </p>
        <div className="completion-status">
          Module Progress: 5 / 5 Milestones Completed
        </div>
      </header>

      <section className="revision-section">
        <h2>Module Overview</h2>
        <p>
          This module introduces React, explains why it is used,
          compares React with traditional DOM manipulation,
          describes React's rendering process, and introduces
          component-based architecture.
        </p>
      </section>

      {topics.map((topic) => (
        <TopicCard key={topic.title} topic={topic} />
      ))}

      <section className="revision-card">
        <h2>Important React concepts to remember</h2>
        <ul>
          <li>React components should start with uppercase letters.</li>
          <li>JSX expressions can be written inside curly braces.</li>
          <li>Use className instead of class in JSX.</li>
          <li>Use a single parent element or a React Fragment when returning multiple JSX elements.</li>
          <li>Use export default to export a component as the default export.</li>
          <li>Use import to bring a component from another file.</li>
          <li>React does not automatically re-render when an ordinary variable changes.</li>
        </ul>
      </section>

      <section className="revision-card">
        <h2>Key terminology</h2>
        <div className="term-list">
          {keyTerms.map((item) => (
            <div className="term-row" key={item.term}>
              <strong>{item.term}</strong>
              <p>{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="revision-card">
        <h2>Interview Questions and Answers</h2>
        {interviewQuestions.map((item, index) => (
          <div className="question-row" key={index}>
            <h3>{index + 1}. {item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>

      <footer className="revision-footer">
        <h2>Module 01 Completed</h2>
        <p>Next Module: Vite and JSX</p>
        <p>Full Stack Engineering Lab</p>
      </footer>
    </main>
  );
}

export default Module01Revision;
