const express = require("express");
const app = express();

const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/about", (req, res) => {
  res.send("Welcome to the About Page!");
});

app.get("/contact", (req, res) => {
  res.send("Contact Us");
});

// Demonstration route: this deliberately returns HTTP 404.
app.get("/random", (req, res) => {
  res.status(404).send("404 Not Found");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
