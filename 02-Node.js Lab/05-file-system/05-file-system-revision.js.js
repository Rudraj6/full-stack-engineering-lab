
/*
MODULE 5: NODE.JS FILE SYSTEM (fs)
Practical revision for backend development

IMPORTANT:
Run this file from the directory containing message.txt,
or update the file path accordingly.
*/

import fs from "node:fs/promises";

async function main() {
    try {
        // 1. Read a file
        const data = await fs.readFile("message.txt", "utf8");
        console.log("File content:", data);

        // 2. Write to a file
        await fs.writeFile("output.txt", "Written using Node.js");
        console.log("File written successfully.");

        // 3. Append to a file
        await fs.appendFile("output.txt", "\nNew line added");
        console.log("Content appended successfully.");

    } catch (error) {
        // 4. Handle a missing file
        if (error.code === "ENOENT") {
            console.error("File or directory was not found.");
        } else {
            console.error("File operation failed:", error.message);
        }
    }
}

main();

/*
INTERVIEW QUICK NOTES

Q: What is the fs module?
A: Node.js module used to work with files and directories.

Q: Why use node:fs/promises?
A: It provides Promise-based file operations that work
   naturally with async/await.

Q: What does ENOENT mean?
A: The requested file or directory does not exist
   at the specified path.

Q: What is the difference between writeFile and appendFile?
A: writeFile replaces existing content by default;
   appendFile adds content to the end.

COMMON MISTAKE:
Relative paths are resolved from process.cwd(),
not automatically from the JavaScript file's folder.
*/
