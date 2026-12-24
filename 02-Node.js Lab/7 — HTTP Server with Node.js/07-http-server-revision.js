
/*
MODULE 7: HTTP SERVER WITH NODE.JS

Practical concepts:
- createServer()
- req and res
- HTTP methods and URL paths
- Status codes
- Basic manual routing
*/

import { createServer } from "node:http";

const server = createServer((req, res) => {
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/plain"
        });
        res.end("Welcome to my server!");

    } else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/plain"
        });
        res.end("This is the About page.");

    } else {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });
        res.end("404 - Page not found");
    }
});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});

/*
INTERVIEW QUICK NOTES

Q: What is createServer()?
A: Creates an HTTP server.

Q: What is req?
A: Contains incoming request information.

Q: What is res?
A: Used to send the server's response.

Q: What does HTTP 200 mean?
A: The request succeeded.

Q: What does HTTP 404 mean?
A: The requested resource was not found.

Q: Why learn this before Express?
A: It explains the underlying HTTP server concepts
   that Express builds on.

NOTE:
This is basic manual routing. Express makes routing
and request handling more convenient.
*/
