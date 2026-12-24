
import { createServer } from "node:http";

const tasks = [
    { id: 1, title: "Learn Node.js", completed: false },
    { id: 2, title: "Practice Express.js", completed: false }
];

const server = createServer((req, res) => {
    if (req.url === "/") {
        res.end("Home Page!");

    } else if (req.url === "/about") {
        res.end("About Page!");

    } else if (req.url === "/tasks" && req.method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(tasks));

    } else if (req.url === "/tasks" && req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            let newTask;

            try {
                newTask = JSON.parse(body);
                if(typeof newTask.title !== "string"){
                    res.statusCode =400;
                    res.end("Title must be a string");
                    return;
                }
                
            } catch (err) {
                newTask.title.trim() === "";
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({
                    message: "Invalid JSON body"
                }));
                return;
            }

            tasks.push(newTask);

            res.statusCode = 201;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({
                message: "Task received successfully",
                task: newTask
            }));
        });

    } else {
        res.statusCode = 404;
        res.end("404 - Page not found");
    }
});

server.listen(5000, () => {
    console.log("Server is listening on port 5000");
});
