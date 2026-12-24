
import "./Module02Revision.css";

const revisionTopics = [
  {
    title: "1. What is Vite?",
    explanation:
      "Vite is a frontend development tool that provides a development server and build tooling for modern frontend applications.",
    points: [
      "Provides a local development server.",
      "Supports fast updates during development.",
      "Provides production build tooling.",
      "Works with React through the React plugin.",
      "Vite is not a replacement for React."
    ],
    code: `// Start the Vite development server
npm run dev

// Create a production build
npm run build

// Preview the production build
npm run preview`
  },
  {
    title: "2. Understanding React and Vite",
    explanation:
      "React and Vite have different responsibilities. React builds the user interface, while Vite provides the development environment and build tooling.",
    points: [
      "React: JavaScript library for building user interfaces.",
      "Vite: frontend development and build tool.",
      "JavaScript: programming language used by React.",
      "JSX: HTML-like syntax written inside JavaScript.",
      "Node.js: JavaScript runtime used by development tools."
    ],
    code: `React = UI library
Vite = Development and build tool
JavaScript = Programming language
JSX = JavaScript syntax extension
Node.js = JavaScript runtime`
  },
  {
    title: "3. React Project Structure",
    explanation:
      "A Vite React project contains configuration files, dependencies, static assets and application source code.",
    points: [
      "index.html: initial HTML document loaded by the browser.",
      "main.jsx: JavaScript entry point that initializes React rendering.",
      "App.jsx: main application component.",
      "App.css: application-specific styling.",
      "index.css: global styling.",
      "package.json: project information, scripts and dependencies.",
      "node_modules: installed packages.",
      "vite.config.js: Vite configuration."
    ],
    code: `Project/
├── node_modules/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js`
  },
  {
    title: "4. How React Renders in the Browser",
    explanation:
      "The browser initially loads index.html. The JavaScript entry point then initializes React and renders the App component inside the root HTML element.",
    points: [
      "The browser initially loads index.html.",
      "index.html contains the root element.",
      "main.jsx imports React rendering utilities and App.",
      "createRoot() connects React to the root element.",
      "App.jsx provides the main application component."
    ],
    code: `// index.html
<div id="root"></div>

// main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);`
  },
  {
    title: "5. Understanding npm Scripts",
    explanation:
      "npm scripts are custom commands defined inside the scripts object of package.json. npm executes the command associated with the script name.",
    points: [
      "dev is a script name, not a reserved keyword.",
      "vite is the command executed by npm run dev.",
      "build runs the Vite production build.",
      "preview runs the local production preview server.",
      "You can create your own npm scripts."
    ],
    code: `"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "oxlint",
  "preview": "vite preview",
  "hello": "node -e \\"console.log('React Lab Started')\\""
}

// Execute scripts:
npm run dev
npm run build
npm run lint
npm run preview
npm run hello`
  },
  {
    title: "6. Vite Development Server and Port",
    explanation:
      "Vite uses port 5173 by default for its development server. You can change the port through vite.config.js.",
    points: [
      "Default development port: 5173.",
      "The project was configured to use port 3000.",
      "The server.port property controls the development server port.",
      "Vite may try another port if the requested port is occupied.",
      "strictPort: true prevents automatic port switching."
    ],
    code: `// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true
  }
});`
  },
  {
    title: "7. Production Build and Preview",
    explanation:
      "The production build prepares optimized frontend files for deployment. Vite generates these files inside the dist folder by default.",
    points: [
      "npm run build creates the production build.",
      "The output is generated inside dist/.",
      "Generated HTML, CSS and JavaScript assets are included.",
      "npm run preview serves the production build locally.",
      "The default preview port is 4173."
    ],
    code: `npm run build
npm run preview

// Typical output:
dist/
├── index.html
└── assets/
    ├── index-xxxxx.js
    └── index-xxxxx.css`
  },
  {
    title: "8. What is JSX?",
    explanation:
      "JSX stands for JavaScript XML. It allows developers to write HTML-like markup inside JavaScript code when building React interfaces.",
    points: [
      "JSX is not HTML.",
      "JSX is written inside JavaScript files.",
      "JSX is transformed into JavaScript by the build tooling.",
      "JSX makes UI code easier to read.",
      "JSX can contain JavaScript expressions using curly braces."
    ],
    code: `// Using JSX
const heading = <h1>Welcome to React</h1>;

// Equivalent React element creation
const heading = React.createElement(
  "h1",
  null,
  "Welcome to React"
);`
  },
  {
    title: "9. JSX Rules",
    explanation:
      "JSX follows certain syntax rules. These rules help create valid and readable React components.",
    points: [
      "Use className instead of class.",
      "Close elements properly, such as <img />.",
      "Return one parent element or use a React Fragment.",
      "Use camelCase for event attributes, such as onClick.",
      "Use curly braces to insert JavaScript expressions.",
      "HTML attributes may have JSX-specific names."
    ],
    code: `// Correct JSX
function Profile() {
  return (
    <div className="profile-card">
      <h1>Developer Profile</h1>
      <img src="/profile.png" alt="Profile" />
      <button onClick={() => console.log("Clicked")}>
        View Profile
      </button>
    </div>
  );
}`
  },
  {
    title: "10. JavaScript Expressions Inside JSX",
    explanation:
      "Curly braces allow JavaScript expressions to be evaluated inside JSX. Their resulting values can be displayed in the browser.",
    points: [
      "Variables can be displayed using curly braces.",
      "Mathematical calculations can be performed.",
      "String expressions can be evaluated.",
      "Function calls that return values can be used.",
      "JavaScript statements such as if and for cannot be written directly inside JSX expressions."
    ],
    code: `function Dashboard() {
  const developer = "Rudra";
  const projects = 5;

  return (
    <div>
      <h1>{developer}</h1>
      <p>Projects: {projects}</p>
      <p>Total: {projects + 2}</p>
    </div>
  );
}`
  },
  {
    title: "11. Conditional Rendering with Ternary",
    explanation:
      "The ternary operator evaluates a condition and returns one of two expressions. It can be used inside JSX to display conditional content.",
    points: [
      "Syntax: condition ? expressionIfTrue : expressionIfFalse.",
      "The first expression runs when the condition is true.",
      "The second expression runs when the condition is false.",
      "It is useful for simple conditional UI."
    ],
    code: `function Availability() {
  const isAvailable = true;

  return (
    <div>
      <p>
        {isAvailable
          ? "Available for opportunities"
          : "Currently unavailable"}
      </p>
    </div>
  );
}`
  },
  {
    title: "12. Components and JSX Integration",
    explanation:
      "React components can be imported into other components and rendered using JSX. This helps organize the application into reusable files.",
    points: [
      "Component names start with uppercase letters.",
      "A functional component returns JSX.",
      "Use <ComponentName /> to render a component.",
      "Use import to access a component from another file.",
      "Named exports require matching named imports.",
      "Default exports can be imported using a chosen local name."
    ],
    code: `// Developer.jsx
export const Developer = () => {
  return <h1>Developer Profile</h1>;
};

// App.jsx
import { Developer } from "./Developer";

function App() {
  return (
    <div>
      <Developer />
    </div>
  );
}

export default App;`
  }
];

const importantTerms = [
  ["Vite", "Frontend development server and build tool."],
  ["JSX", "HTML-like syntax written inside JavaScript."],
  ["npm", "Node Package Manager, used to manage packages and run scripts."],
  ["Node.js", "JavaScript runtime used by development tools."],
  ["Root element", "The HTML element where React mounts the application."],
  ["Entry point", "The JavaScript module that starts application rendering."],
  ["Development server", "A local server used while developing an application."],
  ["Production build", "Optimized output prepared for deployment."],
  ["JSX expression", "A JavaScript expression inserted into JSX using curly braces."],
  ["Ternary operator", "A conditional expression with true and false branches."],
  ["React Fragment", "A wrapper that groups JSX elements without adding a DOM element."]
];

const commonMistakes = [
  {
    mistake: 'Using class="card" in JSX',
    correction: 'Use className="card".',
    reason: "JSX uses className as the attribute for CSS classes."
  },
  {
    mistake: "Forgetting to close an element",
    correction: "Use proper closing tags or self-closing syntax.",
    reason: "JSX requires valid element structure."
  },
  {
    mistake: "Writing a variable without curly braces",
    correction: "Use {variableName}.",
    reason: "Curly braces identify JavaScript expressions inside JSX."
  },
  {
    mistake: "Nesting a paragraph inside another paragraph",
    correction: "Use separate paragraph elements or another suitable wrapper.",
    reason: "HTML does not allow paragraph elements nested inside paragraph elements."
  },
  {
    mistake: "Using onclick instead of onClick",
    correction: "Use onClick.",
    reason: "JSX event attributes generally use camelCase."
  },
  {
    mistake: "Putting if statements directly inside JSX braces",
    correction: "Use a ternary expression for simple conditional output.",
    reason: "JSX braces accept expressions, not statements."
  },
  {
    mistake: "Changing package.json name to change an npm command",
    correction: "Add or edit an entry inside the scripts object.",
    reason: "The package name and script names have different responsibilities."
  }
];

const interviewQuestions = [
  {
    question: "What is Vite?",
    answer: "Vite is a frontend development tool that provides a development server and production build tooling."
  },
  {
    question: "What is the difference between React and Vite?",
    answer: "React is the UI library. Vite provides the development environment and build tooling."
  },
  {
    question: "What is JSX?",
    answer: "JSX is a JavaScript syntax extension that allows HTML-like markup to be written inside JavaScript."
  },
  {
    question: "Is JSX HTML?",
    answer: "No. JSX looks similar to HTML, but it is transformed into JavaScript by the build tooling."
  },
  {
    question: "What is the purpose of main.jsx?",
    answer: "It is the JavaScript entry point that initializes React and renders the App component into the root HTML element."
  },
  {
    question: "What is the purpose of package.json?",
    answer: "It stores project metadata, dependencies, development dependencies and npm scripts."
  },
  {
    question: "Where is the Vite development port configured?",
    answer: "In vite.config.js, inside the server configuration using the port property."
  },
  {
    question: "What does npm run dev execute?",
    answer: "It finds the dev script in package.json and executes the command assigned to it, usually vite."
  },
  {
    question: "What is the purpose of npm run build?",
    answer: "It generates the production build of the frontend application, normally inside the dist folder."
  },
  {
    question: "What is the purpose of curly braces in JSX?",
    answer: "They allow JavaScript expressions to be evaluated and displayed inside JSX."
  },
  {
    question: "Why do we use className instead of class?",
    answer: "JSX uses className as its attribute for assigning CSS classes."
  },
  {
    question: "What is the ternary operator?",
    answer: "It is a conditional expression that returns one value when a condition is true and another when false."
  }
];

function TopicCard({ topic, index }) {
  return (
    <section className="m2-topic-card">
      <div className="m2-topic-number">TOPIC {String(index + 1).padStart(2, "0")}</div>
      <h2>{topic.title}</h2>
      <p className="m2-explanation">{topic.explanation}</p>

      <h3>Important points</h3>
      <ul>
        {topic.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>

      <h3>Code example</h3>
      <pre>
        <code>{topic.code}</code>
      </pre>
    </section>
  );
}

function Module02Revision() {
  return (
    <main className="m2-revision-page">
      <header className="m2-hero">
        <span>FULL STACK ENGINEERING LAB</span>
        <h1>React.js — Module 02</h1>
        <h2>Vite and JSX</h2>
        <p>
          Complete study notes covering Vite, project setup,
          npm scripts, JSX syntax and practical React examples.
        </p>
        <div className="m2-progress">5 / 5 Milestones Completed</div>
      </header>

      <section className="m2-overview">
        <h2>Module Learning Objectives</h2>
        <p>By completing this module, you should understand:</p>
        <ul>
          <li>How a Vite React project is structured.</li>
          <li>How npm scripts execute commands.</li>
          <li>How to configure and run the Vite development server.</li>
          <li>How React rendering starts from main.jsx.</li>
          <li>How to write valid JSX and embed JavaScript expressions.</li>
          <li>How to use ternary expressions for conditional UI.</li>
        </ul>
      </section>

      <section className="m2-section-heading">
        <span>CORE CONCEPTS</span>
        <h2>Complete Topic Notes</h2>
        <p>Explanations, important points and code examples.</p>
      </section>

      {revisionTopics.map((topic, index) => (
        <TopicCard key={topic.title} topic={topic} index={index} />
      ))}

      <section className="m2-topic-card">
        <div className="m2-topic-number">REFERENCE</div>
        <h2>Important JSX Rules — Quick Revision</h2>
        <div className="m2-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Purpose</th>
                <th>JSX syntax</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>CSS class</td><td><code>className</code></td></tr>
              <tr><td>JavaScript expression</td><td><code>{"{variable}"}</code></td></tr>
              <tr><td>Click event</td><td><code>onClick</code></td></tr>
              <tr><td>Self-closing element</td><td><code>{"<img />"}</code></td></tr>
              <tr><td>Fragment</td><td><code>{"<>...</>"}</code></td></tr>
              <tr><td>Render component</td><td><code>{"<Navbar />"}</code></td></tr>
              <tr><td>Ternary</td><td><code>{"condition ? A : B"}</code></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="m2-topic-card">
        <div className="m2-topic-number">REFERENCE</div>
        <h2>Important Technical Terms</h2>
        {importantTerms.map(([term, meaning]) => (
          <div className="m2-term-row" key={term}>
            <strong>{term}</strong>
            <p>{meaning}</p>
          </div>
        ))}
      </section>

      <section className="m2-topic-card">
        <div className="m2-topic-number">DEBUGGING GUIDE</div>
        <h2>Common Mistakes and Corrections</h2>
        {commonMistakes.map((item, index) => (
          <div className="m2-mistake" key={index}>
            <h3>{index + 1}. {item.mistake}</h3>
            <p><strong>Correction:</strong> {item.correction}</p>
            <p><strong>Reason:</strong> {item.reason}</p>
          </div>
        ))}
      </section>

      <section className="m2-topic-card">
        <div className="m2-topic-number">INTERVIEW PREPARATION</div>
        <h2>Technical Interview Questions and Answers</h2>
        {interviewQuestions.map((item, index) => (
          <div className="m2-question-row" key={index}>
            <h3>{index + 1}. {item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>

      <section className="m2-final-checklist">
        <h2>Module 02 — Revision Checklist</h2>
        <p>Use this checklist when revisiting the module.</p>
        <ul>
          <li>Understand the responsibilities of React and Vite.</li>
          <li>Identify the important files in a Vite React project.</li>
          <li>Explain the index.html → main.jsx → App.jsx flow.</li>
          <li>Understand npm scripts and custom commands.</li>
          <li>Configure a Vite development server port.</li>
          <li>Explain the purpose of the dist folder.</li>
          <li>Write valid JSX using className and curly braces.</li>
          <li>Use mathematical and ternary expressions in JSX.</li>
          <li>Recognize and correct common JSX mistakes.</li>
        </ul>
      </section>

      <footer className="m2-revision-footer">
        <h2>Module 02 Completed</h2>
        <p>Next Module: Components and Composition</p>
        <span>FULL STACK ENGINEERING LAB · REACT.JS</span>
      </footer>
    </main>
  );
}

export default Module02Revision;
