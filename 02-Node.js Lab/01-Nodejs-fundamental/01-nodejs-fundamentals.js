
/*
============================================================
FULL STACK ENGINEERING LAB
SECTION 02: NODE.JS LAB
MODULE 01: INTRODUCTION TO NODE.JS AND RUNTIME
============================================================

TOPICS:
1. What is Node.js?
2. JavaScript vs Node.js
3. V8 JavaScript Engine
4. Node.js Runtime and APIs
5. Running a JavaScript File with Node.js
6. Node.js Global Objects
7. process.version
8. process.platform
9. Practical Environment Report
10. Interview Revision Questions

RUN THIS FILE:
node 01-nodejs-fundamentals.js
============================================================
*/


// ==========================================================
// 1. WHAT IS NODE.JS?
// ==========================================================

// Node.js is a JavaScript runtime environment.
// It allows JavaScript to execute outside the browser.
//
// Common use cases:
// - Backend servers
// - REST APIs
// - File system operations
// - Database connectivity
// - Command-line tools
// - Real-time applications
//
// Important:
// JavaScript is the programming language.
// Node.js is the runtime environment used to execute it.

console.log("Hello from Node.js!");


// ==========================================================
// 2. JAVASCRIPT VS NODE.JS
// ==========================================================

// JavaScript is a programming language.
//
// Browser JavaScript is commonly used for:
// - Handling button clicks
// - Updating web page content
// - DOM manipulation
// - Frontend interactions
//
// Node.js is commonly used for:
// - Backend application logic
// - Creating HTTP servers
// - Reading and writing files
// - Accessing environment information
//
// Example of browser-specific code:
//
// document.querySelector("h1");
//
// The document object is provided by the browser DOM.
// It is not available in a standard Node.js environment.
//
// Example of Node.js code:

console.log("This JavaScript is running in Node.js.");


// ==========================================================
// 3. WHAT IS THE V8 ENGINE?
// ==========================================================

// V8 is a JavaScript engine developed by Google.
//
// It executes JavaScript code.
//
// Chrome uses V8.
// Node.js also uses V8.
//
// Node.js combines the V8 engine with Node.js APIs
// and runtime functionality.
//
// Remember:
// V8 executes JavaScript.
// Node.js provides the runtime environment and additional
// capabilities, such as file system and networking APIs.


// ==========================================================
// 4. RUNNING A NODE.JS FILE
// ==========================================================

// Save this file as:
// 01-nodejs-fundamentals.js
//
// Open a terminal in the folder containing the file.
//
// Run:
// node 01-nodejs-fundamentals.js
//
// Node.js executes the JavaScript code in the file.
//
// Example:

const greeting = "Hello from Node.js!";
console.log(greeting);


// ==========================================================
// 5. VARIABLES IN NODE.JS
// ==========================================================

// Node.js uses normal JavaScript syntax.
// We can use const, let, functions, objects and arrays.

const name = "Rudra";
const role = "Full Stack Developer";

console.log(`My name is ${name}.`);
console.log(`I am learning ${role}.`);

// Template literals use backticks.
// ${variable} inserts the value of a variable.


// ==========================================================
// 6. NODE.JS GLOBAL OBJECTS
// ==========================================================

// Node.js provides certain global objects and functions.
//
// Examples:
// - console
// - process
// - setTimeout
// - setInterval
//
// These can be used without importing a module.
//
// The process object provides information about the
// currently running Node.js process.

console.log("Node.js process information is available.");


// ==========================================================
// 7. process.version
// ==========================================================

// process.version returns the Node.js version.
//
// This is useful when checking which version of Node.js
// is running on a computer or deployment server.

console.log("Node.js version:", process.version);

// Example output:
// Node.js version: v24.x.x
//
// The actual version depends on your installation.


// ==========================================================
// 8. process.platform
// ==========================================================

// process.platform identifies the operating system platform.
//
// Common values:
// win32  -> Windows
// linux  -> Linux
// darwin -> macOS
//
// Note:
// Windows reports "win32" even on 64-bit Windows systems.

console.log("Platform:", process.platform);

// Example output on Windows:
// Platform: win32


// ==========================================================
// 9. PRACTICAL TASK: ENVIRONMENT REPORT
// ==========================================================

// This section combines the concepts from the module.

const studentName = "Rudra";
const currentSection = "Node.js Lab";

console.log("\n--- Environment Report ---");
console.log("Name: " + studentName);
console.log("Section: " + currentSection);
console.log("Node.js version: " + process.version);
console.log("Platform: " + process.platform);

// The + operator concatenates strings and values.
//
// A comma in console.log() also prints multiple values:
// console.log("Node.js version:", process.version);
//
// Both approaches work.


// ==========================================================
// 10. COMMON MISTAKES
// ==========================================================

// MISTAKE 1:
// Treating Node.js as a programming language.
//
// CORRECT:
// JavaScript is the language; Node.js is the runtime.


// MISTAKE 2:
// Assuming document.querySelector() works in Node.js.
//
// CORRECT:
// document belongs to the browser DOM and is not available
// in a standard Node.js environment.


// MISTAKE 3:
// Assuming process.version must be imported.
//
// CORRECT:
// process is provided as a Node.js global object.


// MISTAKE 4:
// Expecting process.platform to return "Windows".
//
// CORRECT:
// On Windows, it normally returns "win32".


// MISTAKE 5:
// Forgetting to save the file before executing it.
//
// CORRECT:
// Save the file, then run:
// node 01-nodejs-fundamentals.js


// ==========================================================
// 11. INTERVIEW QUESTIONS AND ANSWERS
// ==========================================================

// Q1. What is Node.js?
// Answer:
// Node.js is a runtime environment that allows JavaScript
// to run outside a web browser.


// Q2. Is Node.js a programming language?
// Answer:
// No. JavaScript is the language; Node.js is the runtime.


// Q3. What is the V8 engine?
// Answer:
// V8 is a JavaScript engine that executes JavaScript.
// Node.js uses V8 to execute JavaScript code.


// Q4. What is process.version?
// Answer:
// It returns the version of Node.js currently running.


// Q5. What is process.platform?
// Answer:
// It returns a platform identifier for the operating system.


// Q6. Is document available by default in Node.js?
// Answer:
// No. document is normally provided by the browser DOM.


// Q7. Can we use console.log() in Node.js?
// Answer:
// Yes. console is available in Node.js.


/*
============================================================
END OF MODULE 01
NEXT MODULE:
Node.js Installation, npm and package.json
============================================================
*/
