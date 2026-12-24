const express = require("express");
const app = express();

const port = 3000;

app.get("/tasks", (req, res) => {
  res.send("All tasks");
});

app.post("/tasks", (req, res) => {
  res.send("Create a new task5");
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

app.listen(port, () => {
  console.log(`Express practice server listening on port ${port}`);
});
