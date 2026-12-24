
/*
MODULE 9: JSON IN NODE.JS

JSON is commonly used to exchange data between
clients and servers.
*/

import fs from "node:fs/promises";

async function main() {
    const user = {
        id: 1,
        name: "Rudra",
        role: "Developer"
    };

    // JavaScript object -> JSON string
    const jsonData = JSON.stringify(user);
    console.log("JSON:", jsonData);

    // JSON string -> JavaScript object
    const parsedUser = JSON.parse(jsonData);
    console.log("Role:", parsedUser.role);

    // Write readable JSON to a file
    await fs.writeFile(
        "user.json",
        JSON.stringify(user, null, 2)
    );

    // Read JSON text from the file
    const fileData = await fs.readFile("user.json", "utf8");
    const savedUser = JSON.parse(fileData);

    console.log("Saved user:", savedUser.name);
}

main().catch((error) => {
    console.error("Operation failed:", error.message);
});

/*
INTERVIEW QUICK NOTES

Q: What does JSON.stringify() do?
A: Converts a JavaScript value into a JSON string.

Q: What does JSON.parse() do?
A: Converts valid JSON text into a JavaScript value.

Q: Why use JSON.stringify(user, null, 2)?
A: To format JSON with two spaces of indentation.

IMPORTANT:
- JSON text must be valid; invalid JSON causes JSON.parse()
  to throw a SyntaxError.
- JSON is a data format, not a database.
- For a real MERN application, use MongoDB for persistent
  application data rather than treating JSON files as a
  replacement for the database.
*/
