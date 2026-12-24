
import React from "react";
import "./Module06Revision.css";

const examples = {
  map: String.raw`const technologies = [
  "HTML", "CSS", "JavaScript", "React"
];

{technologies.map((technology) => (
  <p>{technology}</p>
))}`,

  mapIndex: String.raw`{technologies.map((technology, index) => (
  <p key={technology}>
    {index + 1}. {technology}
  </p>
))}`,

  keys: String.raw`const students = [
  { id: 101, name: "Amit" },
  { id: 102, name: "Rahul" }
];

{students.map((student) => (
  <p key={student.id}>{student.name}</p>
))}`,

  component: String.raw`// StudentCard.jsx
export const StudentCard = ({ student }) => {
  return (
    <>
      <h2>{student.name}</h2>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
    </>
  );
};

// App.jsx
{students.map((student) => (
  <StudentCard
    key={student.id}
    student={student}
  />
))}`,

  filter: String.raw`const reactStudents = students.filter(
  (student) => student.course === "React"
);`,

  filterMap: String.raw`{students
  .filter((student) => student.course === "React")
  .map((student) => (
    <StudentCard
      key={student.id}
      student={student}
    />
  ))}`,

  dashboard: String.raw`const projects = [
  { id: 1, name: "Portfolio", status: "Completed", technology: "React" },
  { id: 2, name: "E-commerce", status: "In Progress", technology: "MERN" },
  { id: 3, name: "Dashboard", status: "Completed", technology: "React" }
];

// All projects
{projects.map((project) => (
  <ProjectCard
    key={project.id}
    project={project}
  />
))}

// Completed projects
{projects
  .filter((project) => project.status === "Completed")
  .map((project) => (
    <ProjectCard
      key={project.id}
      project={project}
    />
  ))}`,

  card: String.raw`// ProjectCard.jsx
export const ProjectCard = ({ project }) => {
  return (
    <>
      <h2>{project.name}</h2>
      <p>Status: {project.status}</p>
      <p>Technology: {project.technology}</p>
    </>
  );
};`
};

const CodeExample = ({ title, code }) => (
  <section className="m06-code-section">
    <h3>{title}</h3>
    <pre>
      <code>{code}</code>
    </pre>
  </section>
);

const Module06Revision = () => {
  return (
    <main className="m06-container">
      <header className="m06-header">
        <p>FULL STACK ENGINEERING LAB · REACT.JS</p>
        <h1>Module 06: Lists and Keys</h1>
        <p>
          Complete revision of rendering lists, keys, arrays of objects,
          reusable components and filtering.
        </p>
        <span className="m06-complete">5/5 Milestones Completed</span>
      </header>

      <section className="m06-section">
        <h2>1. Rendering Lists Using map()</h2>
        <p>
          The map() method iterates through an array and returns a new
          array. In React, it is commonly used to render multiple JSX elements.
        </p>
        <CodeExample title="Basic map()" code={examples.map} />
        <CodeExample title="Using index for numbering" code={examples.mapIndex} />
      </section>

      <section className="m06-section">
        <h2>2. Understanding Keys in React</h2>
        <p>
          A key helps React identify which list items have been added,
          removed or changed between renders.
        </p>
        <CodeExample title="Using a stable ID as key" code={examples.keys} />
        <div className="m06-tip">
          <strong>Important rules</strong>
          <ul>
            <li>Keys should be unique among sibling elements.</li>
            <li>Prefer stable IDs from your data.</li>
            <li>Avoid array indexes when list items can change order or be removed.</li>
            <li>Keys are for React and are not ordinary props.</li>
          </ul>
        </div>
      </section>

      <section className="m06-section">
        <h2>3. Arrays of Objects and Reusable Components</h2>
        <p>
          Each object can be passed to a reusable component through props.
          The map() method creates one component for every object.
        </p>
        <CodeExample title="StudentCard component and rendering" code={examples.component} />
        <div className="m06-tip">
          <strong>Remember</strong>
          <p>
            key={"{student.id}"} identifies the rendered list item.
            student={"{student}"} passes the object to the component.
            They serve different purposes.
          </p>
        </div>
      </section>

      <section className="m06-section">
        <h2>4. Filtering Lists</h2>
        <p>
          The filter() method returns a new array containing only the
          elements that satisfy the supplied condition.
        </p>
        <CodeExample title="Filtering students" code={examples.filter} />
        <CodeExample title="Combining filter() and map()" code={examples.filterMap} />
        <div className="m06-tip">
          <strong>Remember the difference</strong>
          <ul>
            <li>filter() decides which items remain.</li>
            <li>map() converts the remaining items into JSX.</li>
          </ul>
        </div>
      </section>

      <section className="m06-section">
        <h2>5. Practical: Dynamic Project Dashboard</h2>
        <p>
          The final practical combines arrays of objects, reusable
          components, props, keys, map() and filter().
        </p>
        <CodeExample title="App.jsx rendering logic" code={examples.dashboard} />
        <CodeExample title="ProjectCard.jsx" code={examples.card} />
      </section>

      <section className="m06-section">
        <h2>Common Mistakes</h2>
        <ul className="m06-mistakes">
          <li>Forgetting the key prop when rendering lists.</li>
          <li>Using a non-unique value as a key.</li>
          <li>Passing the wrong object or prop name to a component.</li>
          <li>Using map() when you need to select only matching items.</li>
          <li>Using filter() without returning a condition.</li>
          <li>Confusing an entire array with one object from that array.</li>
        </ul>
      </section>

      <section className="m06-section">
        <h2>Interview Questions</h2>
        <details>
          <summary>1. What is map() in React?</summary>
          <p>It is a JavaScript array method commonly used to render a list of JSX elements.</p>
        </details>
        <details>
          <summary>2. Why are keys required in React?</summary>
          <p>Keys help React identify list items between renders and update the list efficiently.</p>
        </details>
        <details>
          <summary>3. Why should we avoid index as a key?</summary>
          <p>
            When items are inserted, deleted or reordered, indexes can point
            to different items and cause incorrect component state or UI behavior.
          </p>
        </details>
        <details>
          <summary>4. What is the difference between map() and filter()?</summary>
          <p>map() transforms every array item. filter() selects items that satisfy a condition.</p>
        </details>
        <details>
          <summary>5. Can we use map() and filter() together?</summary>
          <p>Yes. Filter the array first, then map the matching items into JSX.</p>
        </details>
        <details>
          <summary>6. How do you render an array of objects?</summary>
          <p>Use map(), pass each object to a reusable component through props, and provide a stable key.</p>
        </details>
        <details>
          <summary>7. Is key available as a normal prop?</summary>
          <p>No. React uses key internally. Pass the ID separately if the child component needs it.</p>
        </details>
      </section>

      <footer className="m06-footer">
        <h2>Module 06 Complete</h2>
        <p>Next module: useState and State Updates</p>
        <p>React.js Lab · 6 of 15 modules</p>
      </footer>
    </main>
  );
};

export default Module06Revision;
