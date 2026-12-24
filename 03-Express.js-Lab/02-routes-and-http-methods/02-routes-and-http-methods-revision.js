/*
MODULE 2: ROUTES AND HTTP METHODS

Purpose:
Understand how Express matches requests by HTTP method
and URL path, and how route parameters work.

Run from the Express Lab root:
node 02-routes-and-http-methods-revision.js

Expected terminal output:
Express Module 02 server listening on port 3000

TEST WITH HOPPSCOTCH / POSTMAN:
GET    http://localhost:3000/tasks
POST   http://localhost:3000/tasks
PUT    http://localhost:3000/tasks/3
PATCH  http://localhost:3000/tasks/3
DELETE http://localhost:3000/tasks/3

IMPORTANT:
These are demonstration routes. They return text responses only.
They do not create, update, or delete actual task data.
*/

const express = require("express");
const app = express();

const PORT = 3000;

app.get("/tasks", (req, res) => {
  res.send("All tasks");
});

app.post("/tasks", (req, res) => {
  res.send("Create a new task");
});

app.put("/tasks/:id", (req, res) => {
  res.send(`Task ID: ${req.params.id}`);
});

app.patch("/tasks/:id", (req, res) => {
  res.send(`Task ID: ${req.params.id}`);
});

app.delete("/tasks/:id", (req, res) => {
  res.send(`Task ID: ${req.params.id} is deleted`);
});

app.listen(PORT, () => {
  console.log(`Express Module 02 server listening on port ${PORT}`);
});

/*
INTERVIEW QUICK NOTES

Q: How can GET and POST use the same /tasks path?
A: Express matches both the HTTP method and the path.

Q: Why does typing /tasks into the browser normally trigger GET?
A: Navigating to a URL in the browser address bar normally sends a GET request.

Q: What is GET typically used for?
A: Retrieving data.

Q: What is POST typically used for?
A: Submitting data, often to create a resource.

Q: What is the typical difference between PUT and PATCH?
A: PUT typically replaces a resource representation; PATCH applies a partial update.

Q: What is DELETE typically used for?
A: Deleting a resource.

Q: What does /tasks/:id mean?
A: It defines a route parameter named id. For /tasks/3, req.params.id is the string "3".

Q: Do these routes actually modify tasks?
A: No. They only send placeholder responses. Real CRUD logic will be added later.
*/
