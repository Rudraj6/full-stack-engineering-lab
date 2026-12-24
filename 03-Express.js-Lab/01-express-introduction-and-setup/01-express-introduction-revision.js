/*
MODULE 1: EXPRESS INTRODUCTION AND SETUP

Purpose:
Understand how to create an Express application,
start a server, define basic routes, and send responses.

Run from the Express Lab root:
node 01-express-introduction-revision.js

Expected terminal output:
Express Module 01 server listening on port 3000

Then open these URLs in your browser:
http://localhost:3000/
http://localhost:3000/about
http://localhost:3000/contact
http://localhost:3000/random

IMPORTANT:
This file uses CommonJS syntax (require).
Keep it consistent with a package.json that uses
CommonJS/default module behavior.
*/

const express = require("express");
const app = express();

const PORT = 3000;

// Home route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// About route
app.get("/about", (req, res) => {
  res.send("Welcome to the About Page!");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("Contact Us");
});

// Demonstration route that deliberately returns HTTP 404
app.get("/random", (req, res) => {
  res.status(404).send("404 Not Found");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Express Module 01 server listening on port ${PORT}`);
});

/*
INTERVIEW QUICK NOTES

Q: What does require("express") do?
A: Loads the Express package using CommonJS.

Q: What does express() do?
A: Creates an Express application instance.

Q: What does app.get() do?
A: Registers a handler for matching GET requests.

Q: What are req and res?
A: req represents the incoming request; res is used to send a response.

Q: What does res.send() do?
A: Sends a response body to the client.

Q: Does sending "404 Not Found" text set HTTP status 404?
A: No. Use res.status(404).send("404 Not Found").

Q: Why is /random not a general fallback handler?
A: It only matches the exact /random route. Handling every unknown path is a separate topic.
*/
