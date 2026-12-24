
import path from "node:path";

// 1. Environment variable se PORT lo; default 5000 rakho
const PORT = process.env.PORT || 5000;

// 2. uploads aur profile.jpg ko join karo
const filePath = path.join("uploads", "profile.jpg");

// 3. Teeno values print karo
console.log("Port:", PORT);
console.log("File path:", filePath);
console.log("Working directory:", process.cwd());

/*
MODULE 4: NODE.JS BUILT-IN MODULES
Practical revision for MERN development

1. process.env
   Reads environment variables.
   Commonly used for PORT, database URLs and configuration.

2. path.join()
   Combines path segments using the correct OS separator.

3. process.cwd()
   Returns the current working directory.
*/

// 1. Environment variable with a fallback
// const PORT = process.env.PORT || 5000;
console.log("Port:", PORT);

// 2. Build a file path
// const path = await import("node:path");
// const filePath = path.join("uploads", "profile.jpg");
console.log("File path:", filePath);

// 3. Check the current working directory
console.log("Working directory:", process.cwd());

/*
INTERVIEW QUICK NOTES

Q: What is process.env?
A: An object containing environment variables available
   to the Node.js process.

Q: Why use path.join()?
A: To combine path segments using the correct separator.

Q: What does process.cwd() return?
A: The current working directory of the Node.js process.

IMPORTANT:
Never commit secrets such as database credentials or API
keys to GitHub. Use environment variables instead.
*/
