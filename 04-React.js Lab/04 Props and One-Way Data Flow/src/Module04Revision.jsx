
import "./Module04Revision.css";

const examples = {
  basic: String.raw`// Child component
const ProjectCard = (props) => {
  return <h2>{props.name}</h2>;
};

// Parent component
<ProjectCard name="HackTrack" />`,

  multiple: String.raw`const ProjectCard = (props) => {
  return (
    <>
      <h2>{props.name}</h2>
      <p>{props.technology}</p>
      <p>{props.status}</p>
      <p>{props.year}</p>
    </>
  );
};

// Parent
<ProjectCard
  name="HackTrack"
  technology="MERN Stack"
  status="Completed"
  year="2026"
/>`,

  destructuring: String.raw`const ProjectCard = (props) => {
  const { name, technology, status, year } = props;

  return (
    <>
      <h2>{name}</h2>
      <p>{technology}</p>
      <p>{status}</p>
      <p>{year}</p>
    </>
  );
};`,

  directDestructuring: String.raw`const ProjectCard = ({ name, technology }) => {
  return (
    <>
      <h2>{name}</h2>
      <p>{technology}</p>
    </>
  );
};`,

  dataTypes: String.raw`const StudentCard = ({ name, age, skills, isEnrolled }) => {
  return (
    <>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{skills.join(", ")}</p>
      <p>{isEnrolled ? "Enrolled" : "Not Enrolled"}</p>
    </>
  );
};

// Parent
<StudentCard
  name="Rudra"
  age={21}
  skills={["React", "Node.js", "MongoDB"]}
  isEnrolled={true}
/>`,

  object: String.raw`// Parent
const student = {
  name: "Rudra",
  age: 21,
  course: "React"
};

<StudentCard student={student} />`,

  objectChild: String.raw`// Child
const StudentCard = ({ student }) => {
  return (
    <>
      <h2>{student.name}</h2>
      <p>{student.age}</p>
      <p>{student.course}</p>
    </>
  );
};`,

  array: String.raw`const students = [
  { id: 1, name: "Rudra", age: 21 },
  { id: 2, name: "Amit", age: 22 },
  { id: 3, name: "Rahul", age: 23 }
];

// Access objects
students[0].name; // Rudra
students[1].name; // Amit`,

  map: String.raw`{students.map((student) => (
  <h2>{student.name}</h2>
))}`,

  reusable: String.raw`{students.map((s) => (
  <StudentCard key={s.id} student={s} />
))}`,

  studentCard: String.raw`// StudentCard.jsx
const StudentCard = ({ student }) => {
  return (
    <div>
      <h2>{student.name}</h2>
      <p>Age: {student.age}</p>
    </div>
  );
};

export default StudentCard;`,

  app: String.raw`// App.jsx
import StudentCard from "./components/StudentCard";

const students = [
  { id: 1, name: "Rudra", age: 21 },
  { id: 2, name: "Amit", age: 22 },
  { id: 3, name: "Rahul", age: 23 }
];

const App = () => {
  return (
    <div>
      <h1>Student Directory</h1>

      {students.map((s) => (
        <StudentCard key={s.id} student={s} />
      ))}
    </div>
  );
};

export default App;`
};

const CodeExample = ({ code }) => {
  return (
    <pre className="revision-code">
      <code>{code}</code>
    </pre>
  );
};

const Module04Revision = () => {
  return (
    <main className="revision-container">

      <header className="revision-header">
        <p>REACT.JS LAB · MODULE 04</p>
        <h1>Props and One-Way Data Flow</h1>
        <p>
          Revision notes, syntax examples, practical implementation
          and interview questions.
        </p>
      </header>

      <section className="revision-section">
        <h2>1. What are Props?</h2>
        <p>
          Props (properties) allow a parent component to pass data
          to a child component.
        </p>
        <ul>
          <li>Props make components reusable.</li>
          <li>They reduce repetitive code.</li>
          <li>Data flows from parent to child.</li>
          <li>Props are read-only inside the child component.</li>
        </ul>
        <CodeExample code={examples.basic} />
      </section>

      <section className="revision-section">
        <h2>2. Passing Multiple Props</h2>
        <p>A component can receive multiple properties.</p>
        <CodeExample code={examples.multiple} />
      </section>

      <section className="revision-section">
        <h2>3. Props Destructuring</h2>
        <p>
          Destructuring extracts properties from the props object
          so that they can be used directly.
        </p>
        <CodeExample code={examples.destructuring} />

        <h3>Direct parameter destructuring</h3>
        <CodeExample code={examples.directDestructuring} />

        <p className="revision-tip">
          Declare destructured variables before return, not inside JSX.
        </p>
      </section>

      <section className="revision-section">
        <h2>4. Different Data Types in Props</h2>
        <ul>
          <li>String: text values</li>
          <li>Number: numeric values</li>
          <li>Array: collections of values</li>
          <li>Boolean: true or false</li>
        </ul>
        <CodeExample code={examples.dataTypes} />
      </section>

      <section className="revision-section">
        <h2>5. Passing an Object as a Prop</h2>
        <p>
          You can pass an entire object to a child component
          instead of passing each property individually.
        </p>
        <h3>Parent component</h3>
        <CodeExample code={examples.object} />
        <h3>Child component</h3>
        <CodeExample code={examples.objectChild} />
      </section>

      <section className="revision-section">
        <h2>6. Array of Objects</h2>
        <p>
          An array can contain multiple objects. Each object can
          represent a student, project or product.
        </p>
        <CodeExample code={examples.array} />
      </section>

      <section className="revision-section">
        <h2>7. Rendering Lists Using map()</h2>
        <p>
          The map() method iterates through an array and returns
          a result for every item.
        </p>
        <CodeExample code={examples.map} />

        <h3>Rendering reusable components</h3>
        <CodeExample code={examples.reusable} />

        <ul>
          <li><strong>map():</strong> Iterates through the array.</li>
          <li><strong>s:</strong> Represents the current object.</li>
          <li><strong>student={"{s}"}:</strong> Passes the current object.</li>
          <li><strong>key={"{s.id}"}:</strong> Provides a unique key.</li>
        </ul>
      </section>

      <section className="revision-section">
        <h2>8. Complete Student Directory</h2>
        <h3>StudentCard.jsx</h3>
        <CodeExample code={examples.studentCard} />

        <h3>App.jsx</h3>
        <CodeExample code={examples.app} />
      </section>

      <section className="revision-section">
        <h2>9. Common Mistakes</h2>
        <ul>
          <li>Trying to modify props inside a child component.</li>
          <li>Forgetting curly braces around JavaScript expressions in JSX.</li>
          <li>Declaring const statements inside JSX expressions.</li>
          <li>Forgetting unique keys while rendering lists.</li>
          <li>Accessing nested object properties incorrectly.</li>
          <li>Confusing map() with passing an entire array as one prop.</li>
        </ul>
      </section>

      <section className="revision-section">
        <h2>10. Interview Questions</h2>
        <ol>
          <li>What are props in React?</li>
          <li>Why are props read-only?</li>
          <li>What is one-way data flow?</li>
          <li>How do you pass multiple props?</li>
          <li>What is props destructuring?</li>
          <li>Can props contain arrays and objects?</li>
          <li>What does map() do?</li>
          <li>Why do React lists need keys?</li>
          <li>What is the difference between props and state?</li>
        </ol>
      </section>

      <footer className="revision-footer">
        <h2>Module 04 Completed</h2>
        <p>Props and One-Way Data Flow · 5/5 Milestones</p>
        <p>Next: Module 05 — Events and Conditional Rendering</p>
      </footer>

    </main>
  );
};

export default Module04Revision;
