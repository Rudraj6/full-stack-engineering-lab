import "./Module10Revision.css";

const CodeExample = ({ title, code }) => (
  <section className="m10-code-section">
    <h3>{title}</h3>
    <pre>
      <code>{code}</code>
    </pre>
  </section>
);

const examples = {
  fetch: `fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });`,

  effect: `import { useEffect } from "react";

useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      console.log(error);
    });
}, []);`,

  loading: `const [loading, setLoading] = useState(true);

// After receiving the response:
setLoading(false);

// Conditional rendering:
{loading ? (
  <p>Loading posts...</p>
) : (
  <p>Posts loaded!</p>
)}`,

  error: `const [error, setError] = useState("");

fetch("API_URL")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    return response.json();
  })
  .then((data) => {
    console.log(data);
    setLoading(false);
  })
  .catch((error) => {
    setError(error.message);
    setLoading(false);
  });`,

  posts: `const [posts, setPosts] = useState([]);

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    return response.json();
  })
  .then((data) => {
    setPosts(data);
    setLoading(false);
  })
  .catch((error) => {
    setError(error.message);
    setLoading(false);
  });

// Render the posts:
{posts.map((post) => (
  <div key={post.id}>
    <h3>{post.title}</h3>
    <p>{post.body}</p>
  </div>
))}`,

  complete: `import { useEffect, useState } from "react";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <h1>Developer Posts Dashboard</h1>

      {loading ? (
        <p>Loading posts...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <>
          <h2>Total Posts: {posts.length}</h2>

          {posts.map((post) => (
            <div key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </>
      )}
    </>
  );
};

export default App;`
};

const Module10Revision = () => {
  return (
    <main className="m10-revision">
      <header className="m10-header">
        <p className="m10-label">REACT.JS LAB · MODULE 10</p>
        <h1>API Fetching and Loading/Error States</h1>
        <p>
          Complete revision of fetching API data, managing asynchronous
          requests, and displaying loading, success, and error states.
        </p>
      </header>

      <section className="m10-card">
        <h2>1. Understanding API fetching</h2>
        <p>
          An API allows the React frontend to communicate with a backend
          and receive data.
        </p>
        <p>
          Example: a job portal requests job listings from its backend API.
        </p>
        <CodeExample title="Basic fetch request" code={examples.fetch} />
      </section>

      <section className="m10-card">
        <h2>2. Fetching data with useEffect</h2>
        <p>
          useEffect lets us perform the request after the component has
          rendered.
        </p>
        <CodeExample title="useEffect with fetch" code={examples.effect} />
        <p>
          The empty dependency array means the effect runs after the
          component's initial mount, rather than after every ordinary render.
        </p>
      </section>

      <section className="m10-card">
        <h2>3. Loading state</h2>
        <p>
          Loading state tells the user that the application is waiting for
          an API response.
        </p>
        <CodeExample title="Managing loading" code={examples.loading} />
      </section>

      <section className="m10-card">
        <h2>4. Error handling</h2>
        <p>
          Check response.ok because fetch does not automatically reject
          its Promise for HTTP responses such as 404 or 500.
        </p>
        <CodeExample title="Checking and handling errors" code={examples.error} />
      </section>

      <section className="m10-card">
        <h2>5. Storing and displaying API data</h2>
        <p>
          Store the received data in state. Use map to render each item
          and a stable key to identify each list entry.
        </p>
        <CodeExample title="Posts state and rendering" code={examples.posts} />
      </section>

      <section className="m10-card">
        <h2>6. Complete practical application</h2>
        <p>Developer Posts Dashboard</p>
        <CodeExample title="Complete App.jsx" code={examples.complete} />
      </section>

      <section className="m10-card">
        <h2>7. Common mistakes</h2>
        <ul>
          <li>Calling fetch directly in the component body.</li>
          <li>Forgetting to convert the response using response.json().</li>
          <li>Forgetting to store received data using setPosts().</li>
          <li>Not checking response.ok.</li>
          <li>Forgetting to set loading to false after success or failure.</li>
          <li>Using an undefined error state or setError function.</li>
          <li>Rendering a list without a stable key.</li>
        </ul>
      </section>

      <section className="m10-card">
        <h2>8. Interview questions</h2>
        <ol>
          <li>What is an API?</li>
          <li>What does fetch() do?</li>
          <li>Why do we use useEffect for API requests?</li>
          <li>What does response.json() return?</li>
          <li>Why should we check response.ok?</li>
          <li>What is a Promise?</li>
          <li>Why do we need a loading state?</li>
          <li>How do we handle an API error?</li>
          <li>Why do we store API data in useState?</li>
          <li>Why does React require keys when rendering lists?</li>
        </ol>
      </section>

      <footer className="m10-footer">
        <h2>Module 10 completed</h2>
        <p>API fetching · useEffect · Loading · Error handling · Rendering lists</p>
      </footer>
    </main>
  );
};

export default Module10Revision;