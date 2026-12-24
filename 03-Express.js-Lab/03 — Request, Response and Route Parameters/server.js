const express = require("express");
const app = express();
const port = 3000;

//app.use(express.json()) — incoming JSON request body ko parse karta hai, jisse parsed data req.body mein available ho sake.
app.use(express.json());

app.get("/users/:id", (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

// app.get('/users', (req, res) => {
//   res.send(`User Name: ${req.query.name}`);
// });

// Content-Type: application/json header bhi sahi hona chahiye. Hamare earlier test mein isi header ke missing hone se req.body undefined aa raha tha.

app.post("/users", (req, res) => {
  console.log(req.body);
  res.send(`welcome, ${req.body.name}`);
});

app.get("/users", (req, res) => {
  res.json({
    name: "Rudra",
    age: 25,
  });
});

app.get("/profile", (req, res) => {
  res.status(200).json({
    name: "Rudra",
    age: 22,
    skills: ["JavaScript", "Node.js", "Express"],
  });
});

app.get("/not-found", (req, res) => {
  res.status(404).send("Route not Found");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
