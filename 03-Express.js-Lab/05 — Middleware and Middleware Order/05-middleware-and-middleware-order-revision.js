
/*
========================================================
FULL STACK ENGINEERING LAB
SECTION 03: EXPRESS.JS LAB
MODULE 05: MIDDLEWARE AND MIDDLEWARE ORDER
========================================================

CONTENTS
1. Middleware fundamentals
2. The next() function
3. Middleware execution order
4. Custom request logger
5. Conditional middleware
6. Error prevention using return
7. Testing instructions
8. Quick revision notes

RUN:
node 05-middleware-and-middleware-order-revision.js

TEST IN HOPPSCOTCH:
GET http://localhost:3000/test
GET http://localhost:3000/about
GET http://localhost:3000/admin

========================================================
*/

// 1. IMPORT EXPRESS
const express = require("express");
const app = express();
const PORT = 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// --------------------------------------------------------
// 2. MIDDLEWARE FUNDAMENTALS
// --------------------------------------------------------

// Middleware can execute code before the route handler.
// Calling next() passes control to the next matching handler.

app.use((req, res, next) => {
  console.log("Middleware 1 executed");
  next();
});

// --------------------------------------------------------
// 3. MIDDLEWARE EXECUTION ORDER
// --------------------------------------------------------

app.use((req, res, next) => {
  console.log("Middleware 2 executed");
  next();
});

// Expected order for GET /test:
// Middleware 1 executed
// Middleware 2 executed
// Request received: GET /test
// Route handler executed

// --------------------------------------------------------
// 4. CUSTOM REQUEST LOGGER
// --------------------------------------------------------

app.use((req, res, next) => {
  console.log("Request received:", req.method, req.url);
  next();
});

// Examples:
// GET /test
// POST /users
// GET /products?category=mobile

// --------------------------------------------------------
// 5. CONDITIONAL MIDDLEWARE
// --------------------------------------------------------

// Change this to false to test access denial.
// With false, the request receives HTTP 403.
// With true, the request continues to the route.

app.use((req, res, next) => {
  const isAllowed = true;

  if (!isAllowed) {
    return res.status(403).send("Access Denied");
  }

  next();
});

// --------------------------------------------------------
// 6. TEST ROUTES
// --------------------------------------------------------

app.get("/", (req, res) => {
  res.send("Express Middleware Revision");
});

app.get("/test", (req, res) => {
  console.log("Route handler executed");
  res.send("Done");
});

app.get("/about", (req, res) => {
  res.send("About route reached");
});

// Demonstrates a route-specific access check.
// This check is separate from the global middleware above.
app.get(
  "/admin",
  (req, res, next) => {
    const isAdminAllowed = false;

    if (!isAdminAllowed) {
      return res.status(403).json({
        success: false,
        message: "Admin access denied",
      });
    }

    next();
  },
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to admin",
    });
  }
);

// --------------------------------------------------------
// 7. FALLBACK 404 HANDLER
// --------------------------------------------------------

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// --------------------------------------------------------
// 8. START SERVER
// --------------------------------------------------------

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Press Ctrl + C to stop the server");
});

/*
========================================================
QUICK REVISION
========================================================

req  = Request object
res  = Response object
next = Function to pass control forward

app.use() registers middleware.
Middleware normally runs in registration order.
next() passes control to the next matching handler.
res.send() sends a response.
res.json() sends a JSON response.
res.status(403) sets the HTTP status to 403.
return prevents the current function from continuing.

IMPORTANT:
If a response has already been sent, do not call next()
to continue into another handler that sends a response.

If middleware neither sends a response nor calls next(),
the request may remain pending.

HTTP 403 = Forbidden
HTTP 404 = Not Found
HTTP 500 = Internal Server Error

========================================================
END OF MODULE 05 REVISION
========================================================
*/
