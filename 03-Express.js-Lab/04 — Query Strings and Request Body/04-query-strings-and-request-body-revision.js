
/*
============================================================
FULL STACK ENGINEERING LAB
SECTION 03: EXPRESS.JS LAB
MODULE 04: QUERY STRINGS AND REQUEST BODY
============================================================

FILE NAME:
04-query-strings-and-request-body-revision.js

============================================================
CONTENTS / TOPIC INDEX
============================================================

PART 01: Express Setup and Middleware
  - Express application setup
  - express.json()
  - express.urlencoded({ extended: true })

PART 02: Query Strings
  - req.query
  - Multiple query parameters
  - Default values when parameters are missing

PART 03: Request Body Formats
  - JSON request body
  - URL-encoded form body
  - Content-Type header
  - Accessing values using req.body

PART 04: HTTP Methods
  - POST: create/submit a resource
  - PUT: replace a resource
  - PATCH: partially update a resource

PART 05: Route Parameters + Request Body
  - req.params.id
  - req.body.location
  - Reading URL and body data together

PART 06: Input Validation and Status Codes
  - Missing input validation
  - 400 Bad Request
  - 200 OK
  - 201 Created

PART 07: Return and Response Handling
  - Early return from a route handler
  - Preventing multiple responses
  - Understanding ERR_HTTP_HEADERS_SENT

PART 08: Quick Revision and Testing Guide
  - Hoppscotch test URLs
  - Example request bodies
  - Common interview points

============================================================
IMPORTANT
============================================================

1. These routes demonstrate request/response handling.
2. They DO NOT save or update data in MongoDB.
3. express.json() parses JSON request bodies.
4. express.urlencoded() parses URL-encoded form bodies.
5. Register middleware BEFORE routes that use req.body.
6. Use exactly one response per request execution path.
7. This file uses CommonJS: require().

============================================================
SETUP
============================================================

Install Express in the Express.js Lab root if not installed:

npm install express

Run this file from its folder:

node 04-query-strings-and-request-body-revision.js

Server URL:
http://localhost:3000

============================================================
PART 01: EXPRESS SETUP AND MIDDLEWARE
============================================================
*/

const express = require('express');

const app = express();
const PORT = 3000;

// Parses incoming JSON request bodies.
app.use(express.json());

// Parses application/x-www-form-urlencoded request bodies.
app.use(express.urlencoded({ extended: true }));

/*
============================================================
PART 02: QUERY STRINGS — req.query
============================================================

TEST:
GET http://localhost:3000/products?category=mobile&maxPrice=20000

EXPECTED RESPONSE:
{
  "category": "mobile",
  "maxPrice": "20000"
}

CONCEPTS:
- req.query reads query-string parameters.
- & separates multiple query parameters.
- Missing values can be handled using default values.
- Query parameter values are generally strings.
*/

app.get('/products', (req, res) => {
  const category = req.query.category || 'All categories';
  const maxPrice = req.query.maxPrice || '1000000';

  return res.status(200).json({
    category,
    maxPrice
  });
});

/*
============================================================
PART 03: REQUEST BODY FORMATS
============================================================

A) JSON BODY

CONTENT-TYPE:
application/json

EXAMPLE BODY:
{
  "name": "Rudra",
  "age": 22
}

B) URL-ENCODED BODY

CONTENT-TYPE:
application/x-www-form-urlencoded

EXAMPLE BODY:
name=Rudra&age=22

MIDDLEWARE:
express.json()
express.urlencoded({ extended: true })

Both formats can be accepted by this same registration route,
provided the client sends the appropriate Content-Type.
*/

app.post('/register', (req, res) => {
  const { name, age } = req.body || {};

  if (!name || age === undefined || age === null || age === '') {
    return res.status(400).json({
      error: 'Name and age are required'
    });
  }

  return res.status(201).json({
    message: `Hi ${name}, your age is ${age}`
  });
});

/*
HOPPSCOTCH TEST FOR /register

Method:
POST

URL:
http://localhost:3000/register

OPTION A — Select JSON body:
{
  "name": "Rudra",
  "age": 22
}

OPTION B — Select URL Encoded body:
name = Rudra
age  = 22

Expected successful response:
{
  "message": "Hi Rudra, your age is 22"
}

Missing name or age:
400 Bad Request
*/

/*
============================================================
PART 04: POST, PUT AND PATCH
============================================================

POST:
Commonly used to create or submit a resource.

PUT:
Commonly used to replace a resource.

PATCH:
Commonly used to partially update a resource.

These are demonstration routes only. No database changes occur.
*/

// POST — Create/submit demonstration.
app.post('/users', (req, res) => {
  return res.status(201).json({
    message: 'New user created (demo only)'
  });
});

// PUT — Replace demonstration.
// TEST: PUT http://localhost:3000/users/10
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;

  return res.status(200).json({
    message: `User ${userId} replaced (demo only)`
  });
});

/*
============================================================
PART 05: ROUTE PARAMS + REQUEST BODY
============================================================

TEST:
PATCH http://localhost:3000/users/10

HEADER:
Content-Type: application/json

BODY:
{
  "location": "Mumbai"
}

req.params.id     -> "10"
req.body.location -> "Mumbai"
*/

app.patch('/users/:id', (req, res) => {
  const userId = req.params.id;
  const newLocation = req.body?.location;

  if (
    typeof newLocation !== 'string' ||
    !newLocation.trim()
  ) {
    return res.status(400).json({
      error: 'Location is required'
    });
  }

  return res.status(200).json({
    message: `User ${userId} location updated to ${newLocation}`
  });
});

/*
============================================================
PART 06: INPUT VALIDATION AND STATUS CODES
============================================================

TEST:
PATCH http://localhost:3000/products/10

HEADER:
Content-Type: application/json

BODY:
{
  "price": 500
}

Expected success:
{
  "message": "Product 10 price updated to 500"
}

Empty body:
{
  "error": "A valid non-negative price is required"
}

NOTE:
The validation checks that price is provided, numeric, and
non-negative. This is a demonstration, not a complete business
validation policy.
*/

app.patch('/products/:id', (req, res) => {
  const productId = req.params.id;
  const newPrice = req.body?.price;

  if (
    newPrice === undefined ||
    newPrice === null ||
    newPrice === '' ||
    !Number.isFinite(Number(newPrice)) ||
    Number(newPrice) < 0
  ) {
    return res.status(400).json({
      error: 'A valid non-negative price is required'
    });
  }

  return res.status(200).json({
    message: `Product ${productId} price updated to ${Number(newPrice)}`
  });
});

/*
============================================================
PART 07: RETURN AND RESPONSE HANDLING
============================================================

CORRECT:
if (!newLocation) {
  return res.status(400).json({
    error: 'Location is required'
  });
}

return res.json({
  message: 'Location accepted'
});

WHY USE return?
- It exits the current route-handler function.
- It prevents later response code from executing in that path.
- It helps prevent ERR_HTTP_HEADERS_SENT.

IMPORTANT:
res.json() sends a response.
return exits the function.
They perform different jobs.

A request should not receive multiple responses.
*/

/*
============================================================
PART 08: QUICK REVISION
============================================================

req.query:
Reads query-string values.
Example: /products?category=mobile

req.params:
Reads dynamic URL path values.
Example: /users/:id

req.body:
Reads parsed request-body data.

express.json():
Parses JSON request bodies.

express.urlencoded({ extended: true }):
Parses URL-encoded form request bodies.

Content-Type:
Describes the format of the request body.

application/json:
Used when sending a JSON request body.

application/x-www-form-urlencoded:
Used when sending URL-encoded form data.

POST:
Commonly used to create/submit resources.

PUT:
Commonly used to replace a resource.

PATCH:
Commonly used to partially update a resource.

200:
OK — successful request.

201:
Created — resource created.

400:
Bad Request — invalid or missing input.

404:
Not Found — requested route/resource not found.

return res.status(...).json(...):
Sends a response and exits the current function.

ERR_HTTP_HEADERS_SENT:
Usually means the server tried to send another response
after the response had already been sent.

============================================================
END OF MODULE 04 REVISION FILE
============================================================
*/

// Fallback for unmatched routes.
// Keep this AFTER the routes above.
app.use((req, res) => {
  return res.status(404).json({
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(
    `Module 04 revision server running at http://localhost:${PORT}`
  );
});
