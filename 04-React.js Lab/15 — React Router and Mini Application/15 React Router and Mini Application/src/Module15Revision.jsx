
import React from "react";
import "./Module15Revision.css";

const revisionTopics = [
  {
    title: "1. What is React Router?",
    points: [
      "React Router connects URL paths to React components.",
      "It enables client-side navigation in a Single Page Application.",
      "Navigation can happen without a full page reload."
    ],
    code: [
      "import { BrowserRouter, Routes, Route } from 'react-router';",
      "",
      "<BrowserRouter>",
      "  <Routes>",
      "    <Route path='/' element={<Home />} />",
      "    <Route path='/about' element={<About />} />",
      "  </Routes>",
      "</BrowserRouter>"
    ].join("\n")
  },
  {
    title: "2. BrowserRouter, Routes and Route",
    points: [
      "BrowserRouter: provides routing functionality to the app.",
      "Routes: contains the route definitions.",
      "Route: maps a URL path to a component."
    ],
    code: [
      "<BrowserRouter>",
      "  <Routes>",
      "    <Route path='/' element={<Home />} />",
      "    <Route path='/about' element={<About />} />",
      "    <Route path='/products' element={<Products />} />",
      "  </Routes>",
      "</BrowserRouter>"
    ].join("\n")
  },
  {
    title: "3. Link and NavLink",
    points: [
      "Link navigates between routes without reloading the page.",
      "NavLink provides an isActive value for the current route.",
      "Use NavLink when navigation needs active-route styling."
    ],
    code: [
      "import { Link, NavLink } from 'react-router';",
      "",
      "<Link to='/products'>Products</Link>",
      "",
      "<NavLink",
      "  to='/about'",
      "  className={({ isActive }) =>",
      "    isActive ? 'active' : ''",
      "  }",
      ">",
      "  About",
      "</NavLink>"
    ].join("\n")
  },
  {
    title: "4. Dynamic Routes and useParams",
    points: [
      "A dynamic route uses a parameter such as :id.",
      "useParams reads the parameter from the URL.",
      "Convert the ID to a number when comparing it with numeric IDs."
    ],
    code: [
      "<Route path='/products/:id' element={<Product />} />",
      "",
      "import { useParams } from 'react-router';",
      "",
      "const Product = () => {",
      "  const { id } = useParams();",
      "  return <h1>Product ID: {id}</h1>;",
      "};"
    ].join("\n")
  },
  {
    title: "5. Shared Data — Single Source of Truth",
    points: [
      "Keep reusable product data in one shared file.",
      "Import the same data into the product list and detail pages.",
      "Avoid maintaining duplicate arrays in multiple components."
    ],
    code: [
      "// src/data/products.js",
      "const products = [",
      "  { id: 101, name: 'Laptop', price: 50000 },",
      "  { id: 102, name: 'Mobile', price: 20000 },",
      "  { id: 103, name: 'Headphones', price: 3000 }",
      "];",
      "",
      "export default products;",
      "",
      "// In Products.jsx and Product.jsx:",
      "import products from '../data/products';"
    ].join("\n")
  },
  {
    title: "6. Product List and Dynamic Details",
    points: [
      "map() renders the product list.",
      "Link sends the selected product ID in the URL.",
      "find() locates the selected product.",
      "Number(id) converts the URL parameter to a number."
    ],
    code: [
      "// Products.jsx",
      "{products.map(product => (",
      "  <div key={product.id}>",
      "    <h2>{product.name}</h2>",
      "    <Link to={`/products/${product.id}`}>",
      "      View Details",
      "    </Link>",
      "  </div>",
      "))}",
      "",
      "// Product.jsx",
      "const { id } = useParams();",
      "const product = products.find(",
      "  item => item.id === Number(id)",
      ");",
      "",
      "if (!product) return <h2>Product not found</h2>;"
    ].join("\n")
  },
  {
    title: "7. Not Found — 404 Route",
    points: [
      "The wildcard path * catches unmatched routes.",
      "Place it inside Routes as the fallback route.",
      "A valid product URL with an unknown ID is different: it reaches Product and displays Product not found."
    ],
    code: [
      "<Route path='*' element={<NotFound />} />",
      "",
      "// NotFound.jsx",
      "import { Link } from 'react-router';",
      "",
      "const NotFound = () => (",
      "  <>",
      "    <h1>404 - Page Not Found</h1>",
      "    <Link to='/'>Go Home</Link>",
      "  </>",
      ");"
    ].join("\n")
  },
  {
    title: "8. Complete Route Configuration",
    points: [
      "Keep Navbar inside BrowserRouter so its links can navigate.",
      "Define specific routes for pages and dynamic product IDs.",
      "Use the wildcard route for unknown URL paths."
    ],
    code: [
      "<BrowserRouter>",
      "  <Navbar />",
      "  <Routes>",
      "    <Route path='/' element={<Home />} />",
      "    <Route path='/about' element={<About />} />",
      "    <Route path='/products' element={<Products />} />",
      "    <Route path='/products/:id' element={<Product />} />",
      "    <Route path='*' element={<NotFound />} />",
      "  </Routes>",
      "</BrowserRouter>"
    ].join("\n")
  }
];

const Module15Revision = () => {
  return (
    <main className="module15-revision">
      <header className="revision-header">
        <p className="revision-label">REACT.JS LAB · MODULE 15</p>
        <h1>React Router & Mini Application</h1>
        <p>
          Revise routing, navigation, dynamic URLs, shared data
          and 404 handling.
        </p>
        <div className="revision-progress">15 / 15 Modules Completed</div>
      </header>

      <section className="revision-section">
        <h2>Core Concepts</h2>
        <div className="revision-grid">
          {revisionTopics.map((topic, index) => (
            <article className="revision-card" key={topic.title}>
              <h3>{topic.title}</h3>

              <ul>
                {topic.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <pre>
                <code>{topic.code}</code>
              </pre>
            </article>
          ))}
        </div>
      </section>

      <section className="revision-section">
        <h2>Important Interview Questions</h2>

        <div className="interview-card">
          <h3>What is React Router?</h3>
          <p>
            A routing library that maps URL paths to React components
            and supports client-side navigation.
          </p>
        </div>

        <div className="interview-card">
          <h3>Link vs NavLink?</h3>
          <p>
            Both navigate without a full page reload. NavLink also
            provides active-route information.
          </p>
        </div>

        <div className="interview-card">
          <h3>What does useParams do?</h3>
          <p>
            It reads dynamic parameters from the current URL.
          </p>
        </div>

        <div className="interview-card">
          <h3>Why use a shared data file?</h3>
          <p>
            It avoids duplicate data and keeps multiple components
            consistent.
          </p>
        </div>

        <div className="interview-card">
          <h3>What is the purpose of path='*'?</h3>
          <p>
            It acts as a fallback for URLs that do not match
            another defined route.
          </p>
        </div>
      </section>

      <footer className="revision-footer">
        <h2>Module 15 Complete</h2>
        <p>
          You have completed the React.js Lab. Revisit these
          examples and practise building routes independently.
        </p>
      </footer>
    </main>
  );
};

export default Module15Revision;
