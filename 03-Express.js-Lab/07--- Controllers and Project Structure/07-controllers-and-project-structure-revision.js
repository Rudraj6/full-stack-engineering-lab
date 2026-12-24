
/*
MODULE 07 — CONTROLLERS AND PROJECT STRUCTURE
Express.js Lab — Revision Notes

Topics:
1. Why we separate files
2. Controllers
3. Express Router
4. import and export
5. Mounting routes
6. Complete request-response flow
7. Common mistakes

ES MODULE SETUP:
Add "type": "module" to package.json.
Use .js extensions in relative imports.
*/

// ==================================================
// 1. RECOMMENDED PROJECT STRUCTURE
// ==================================================

/*
03-express.js-lab/
|
|-- server.js
|-- routes/
|   |-- productRoutes.js
|   |-- userRoutes.js
|   |-- orderRoutes.js
|
|-- controllers/
    |-- productController.js
    |-- userController.js
    |-- orderController.js
*/

// ==================================================
// 2. SERVER.JS — MAIN APPLICATION
// ==================================================

/*
import express from "express";

import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
const port = 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// Mount separate routers
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Hello");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
*/

// ==================================================
// 3. CONTROLLER — ORDERCONTROLLER.JS
// ==================================================

/*
export const getOrders = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Orders fetched successfully",
        order: [
            { name: "iphone", price: 250000 },
            { name: "laptop", price: 5000 }
        ]
    });
};
*/

// A controller handles the request logic and response.
// This example returns hardcoded sample data.

// ==================================================
// 4. ROUTER — ORDERRoutes.JS
// ==================================================

/*
import express from "express";
import { getOrders } from "../controllers/orderController.js";

const router = express.Router();

router.get("/", getOrders);

export default router;
*/

// express.Router() creates a separate router.
// router.get() registers a GET route on that router.
// export default makes the router available to server.js.

// ==================================================
// 5. HOW THE FINAL URL IS CREATED
// ==================================================

/*
server.js:
app.use("/orders", orderRoutes);

orderRoutes.js:
router.get("/", getOrders);

Final endpoint:
GET /orders

Another example:
app.use("/products", productRoutes);
router.get("/:id", getProductById);

Final endpoint:
GET /products/:id

Example request:
GET /products/10
*/

// ==================================================
// 6. IMPORT AND EXPORT
// ==================================================

/*
// Named export:
export const getUsers = (req, res) => {
    res.json({ success: true, data: [] });
};

// Named import — name must match:
import { getUsers } from "../controllers/userController.js";

// Default export:
export default router;

// Default import — local name can differ:
import orderRoutes from "./routes/orderRoutes.js";
*/

// ==================================================
// 7. RESPONSIBILITIES
// ==================================================

/*
server.js:
- Creates the Express application.
- Registers middleware.
- Mounts routers.
- Starts the server.

Routes:
- Define endpoints and HTTP methods.
- Connect endpoints to controller functions.

Controllers:
- Handle request logic.
- Read request data.
- Send responses.

Router:
- Groups related routes into a reusable module.
*/

// ==================================================
// 8. REQUEST-RESPONSE FLOW
// ==================================================

/*
Client requests GET /orders
        |
        v
server.js receives request
        |
        v
app.use("/orders", orderRoutes)
        |
        v
router.get("/", getOrders)
        |
        v
getOrders(req, res) executes
        |
        v
res.status(200).json(...)
        |
        v
Client receives JSON response
*/

// ==================================================
// 9. COMMON MISTAKES
// ==================================================

/*
1. Missing .js extension in a relative ESM import.

   Incorrect:
   import { getOrders } from "../controllers/orderController";

   Correct:
   import { getOrders } from "../controllers/orderController.js";

2. Mixing CommonJS and ES modules.

   CommonJS: require(), module.exports
   ES modules: import, export

   Use ES modules consistently in this project.

3. Importing a named export that does not exist.

   Controller:
   export const getOrders = ...

   Import:
   import { getOrders } from "...";

4. Forgetting to export the router.

   export default router;

5. Using the wrong mount path.

   app.use("/order", orderRoutes) + router.get("/")
   results in GET /order, not GET /orders.

6. Forgetting that the mount path and router path combine.

   "/products" + "/:id" = "/products/:id"
*/

// ==================================================
// 10. IMPORTANT DISTINCTION
// ==================================================

/*
app:
The main Express application.

router:
A smaller group of related routes.

controller:
The function that handles a matching route.

req:
Incoming request information.

res:
Used to send the response.

NOTE:
The sample orders/products in this module are hardcoded.
A controller does not automatically save or fetch database data.
That requires additional database logic.
*/
