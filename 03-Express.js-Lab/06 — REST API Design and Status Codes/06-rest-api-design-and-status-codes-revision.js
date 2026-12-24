
/*
========================================================
FULL STACK ENGINEERING LAB
SECTION 03: EXPRESS.JS LAB
MODULE 06: REST API DESIGN AND STATUS CODES
========================================================

CONTENTS
1. REST API fundamentals
2. HTTP methods and endpoints
3. HTTP status codes
4. Consistent JSON responses
5. GET all products
6. GET product by ID
7. POST request validation
8. PATCH resource existence check
9. DELETE endpoint example
10. 404 fallback handler
11. Testing with Hoppscotch
12. Quick revision notes

RUN:
node 06-rest-api-design-and-status-codes-revision.js

========================================================
*/

// 1. EXPRESS SETUP
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Sample in-memory data.
// Changes will not persist after restarting the server.
const products = [
  { id: 1, name: "Keyboard", price: 1200 },
  { id: 2, name: "Mouse", price: 500 }
];

const users = [
  { id: 1, name: "Aman", email: "aman@example.com" },
  { id: 10, name: "Riya", email: "riya@example.com" }
];

// 2. REST METHODS QUICK REFERENCE
//
// GET     /products       -> Retrieve all products
// GET     /products/1     -> Retrieve product with ID 1
// POST    /products       -> Create a product
// PUT     /products/1     -> Replace a product
// PATCH   /products/1     -> Partially update a product
// DELETE  /products/1     -> Delete a product

// 3. GET ALL PRODUCTS
app.get("/products", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Products fetched successfully",
    data: products
  });
});

// 4. GET PRODUCT BY ID
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product fetched successfully",
    data: product
  });
});

// 5. POST PRODUCT — VALIDATION DEMO
app.post("/products", (req, res) => {
  const { name, price } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid product name and positive price are required"
    });
  }

  // This example validates the request but does not save it.
  return res.status(201).json({
    success: true,
    message: "Product request validated; creation is simulated",
    data: { name, price }
  });
});

// 6. GET USER BY ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  return res.status(200).json({
    success: true,
    data: user
  });
});

// 7. POST USER — REQUIRED-FIELD VALIDATION
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required"
    });
  }

  // No user is stored in this demonstration.
  return res.status(201).json({
    success: true,
    message: "Request validated; user creation is simulated"
  });
});

// 8. PATCH USER — EXISTENCE CHECK DEMO
app.patch("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  // This route checks existence only; it does not update fields.
  return res.status(200).json({
    success: true,
    message: "User exists; update logic is not implemented"
  });
});

// 9. DELETE PRODUCT — EXISTENCE CHECK DEMO
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  // This route checks existence only; it does not delete the product.
  return res.status(200).json({
    success: true,
    message: "Product exists; deletion is not implemented"
  });
});

// 10. FALLBACK 404 HANDLER
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// 11. START SERVER
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Module 06 revision server is ready");
});

/*
========================================================
12. QUICK REVISION
========================================================

GET     -> Retrieve resources
POST    -> Create a resource
PUT     -> Replace a resource
PATCH   -> Partially update a resource
DELETE  -> Delete a resource

200 -> OK
201 -> Created
400 -> Bad Request
401 -> Unauthorized (authentication required/invalid)
403 -> Forbidden (access not permitted)
404 -> Not Found
500 -> Internal Server Error

req.params.id -> Read an ID from the URL
req.body      -> Read parsed request data
.find()       -> Find the first matching element
.find() miss  -> undefined
res.json()    -> Send a JSON response
return        -> Exit the current handler

IMPORTANT:
The POST, PATCH, and DELETE examples above are demos.
They do not persist, update, or delete data.

========================================================
END OF MODULE 06 REVISION
========================================================
*/
