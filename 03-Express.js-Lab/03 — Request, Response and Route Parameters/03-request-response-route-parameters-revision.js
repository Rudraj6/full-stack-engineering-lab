
const express = require('express');

const app = express();
const PORT = 3000;

// Parse incoming JSON request bodies.
// Register middleware before routes.
app.use(express.json());

// 1. req.params
// Test: GET /users/10
app.get('/users/:id', (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

// 2. req.query
// Test: GET /search?name=Rudra
app.get('/search', (req, res) => {
  res.send(`Search name: ${req.query.name}`);
});

// 3. req.body
// Test: POST /users
// Header: Content-Type: application/json
// Body: { "name": "Rudra" }
app.post('/users', (req, res) => {
  const { name } = req.body || {};

  if (!name) {
    return res.status(400).json({
      error: 'The name field is required'
    });
  }

  return res.status(201).json({
    message: 'User created successfully',
    user: { name }
  });
});

// 4. res.send()
app.get('/message', (req, res) => {
  res.send('Welcome to the Express.js Lab');
});

// 5. res.json() and res.status()
app.get('/profile', (req, res) => {
  res.status(200).json({
    name: 'Rudra',
    age: 22,
    skills: ['JavaScript', 'Node.js', 'Express']
  });
});

// 6. Explicit 404 example
app.get('/not-found', (req, res) => {
  res.status(404).send('Route not found');
});

// Fallback for unmatched routes; keep this after other routes.
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(
    `Module 03 revision server running at http://localhost:${PORT}`
  );
});

/*
QUICK REVISION

req.params:
  Dynamic route values, e.g. /users/:id

req.query:
  Query-string values, e.g. /search?name=Rudra

req.body:
  Parsed request body. For JSON, use express.json()
  and send Content-Type: application/json.

res.send():
  Sends a response, commonly text.

res.json():
  Sends a JSON response.

res.status(code):
  Sets the HTTP status code; chain with .send() or .json().

Common status codes:
  200 = OK
  201 = Created
  400 = Bad Request
  401 = Unauthorized
  404 = Not Found
  500 = Internal Server Error
*/
