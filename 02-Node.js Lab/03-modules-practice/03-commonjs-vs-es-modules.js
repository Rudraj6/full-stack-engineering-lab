
/*
============================================================
FULL STACK ENGINEERING LAB
SECTION 02: NODE.JS LAB
MODULE 03: COMMONJS VS ES MODULES
============================================================

TOPICS:
1. What Are Modules?
2. Why Modules Are Useful
3. CommonJS
4. module.exports and require()
5. ES Modules
6. Named Exports and Imports
7. Default Exports and Imports
8. package.json and type: module
9. CommonJS vs ES Modules
10. Common Mistakes
11. Interview Questions

IMPORTANT:
The examples below demonstrate module syntax.
The multi-file examples must be saved in separate files
to run as written.
============================================================
*/


// ==========================================================
// 1. WHAT ARE MODULES?
// ==========================================================

// A module is a file that can expose selected functionality
// for use by other files.
//
// Modules help us:
// - Organize code
// - Reuse functions
// - Separate responsibilities
// - Maintain larger applications more easily


// ==========================================================
// 2. COMMONJS
// ==========================================================

// CommonJS is a module system supported by Node.js.
//
// It commonly uses:
// - require()
// - module.exports
//
// Explicit CommonJS file extension: .cjs


// File: math.cjs
//
// function multiply(a, b) {
//     return a * b;
// }
//
// module.exports = { multiply };


// File: index.cjs
//
// const { multiply } = require("./math.cjs");
//
// console.log(multiply(5, 3)); // 15


// ==========================================================
// 3. module.exports
// ==========================================================

// module.exports determines what a CommonJS module exposes.
//
// Example:
//
// function add(a, b) {
//     return a + b;
// }
//
// module.exports = { add };
//
// Another CommonJS file can then use:
//
// const { add } = require("./math.cjs");
//
// console.log(add(10, 20)); // 30


// ==========================================================
// 4. ES MODULES (ESM)
// ==========================================================

// ES Modules are the standard JavaScript module system.
//
// They use:
// - export
// - import
//
// Explicit ES Module file extension: .mjs
//
// A package.json containing:
//
// {
//   "type": "module"
// }
//
// makes .js files in that package scope use ES Modules.


// ==========================================================
// 5. NAMED EXPORTS AND IMPORTS
// ==========================================================

// File: math.js
//
// export const multiply = (a, b) => a * b;
//
// Alternative:
//
// export function multiply(a, b) {
//     return a * b;
// }
//
// File: index.js
//
// import { multiply } from "./math.js";
//
// console.log(multiply(5, 3)); // 15
//
// Named imports use the exported name inside braces.


// ==========================================================
// 6. DEFAULT EXPORTS AND IMPORTS
// ==========================================================

// File: math.js
//
// const multiply = (a, b) => a * b;
//
// export default multiply;
//
// File: index.js
//
// import multiply from "./math.js";
//
// console.log(multiply(5, 3)); // 15
//
// Default imports do not require braces.
// A module can have one default export.


// ==========================================================
// 7. NAMED VS DEFAULT EXPORT
// ==========================================================

// NAMED EXPORT:
//
// export const multiply = (a, b) => a * b;
//
// Import:
//
// import { multiply } from "./math.js";
//
// DEFAULT EXPORT:
//
// const multiply = (a, b) => a * b;
// export default multiply;
//
// Import:
//
// import multiply from "./math.js";
//
// Remember:
// Named import -> braces
// Default import -> no braces


// ==========================================================
// 8. package.json CONFIGURATION
// ==========================================================

// Example package.json:
//
// {
//   "type": "module"
// }
//
// With this configuration, .js files in the package scope
// are interpreted as ES Modules.
//
// Explicit extensions can also be used:
// .mjs -> ES Modules
// .cjs -> CommonJS
//
// This is useful when working with existing projects
// that use different module systems.


// ==========================================================
// 9. COMMONJS VS ES MODULES
// ==========================================================

// CommonJS:
// const math = require("./math.cjs");
// module.exports = { multiply };
//
// ES Modules:
// import { multiply } from "./math.js";
// export { multiply };
//
// Both systems can organize and reuse code.
// Their syntax and loading behavior differ.


// ==========================================================
// 10. COMMON MISTAKES
// ==========================================================

// MISTAKE 1:
//
// export multiply((a, b) => a * b);
//
// This is not valid export syntax.
//
// CORRECT NAMED EXPORT:
//
// export const multiply = (a, b) => a * b;


// MISTAKE 2:
//
// export const multiply = (a, b) => a * b;
//
// import multiply from "./math.js";
//
// The export is named, but the import is written as default.
//
// CORRECT:
//
// import { multiply } from "./math.js";


// MISTAKE 3:
//
// import { multiply } from "./math.js";
//
// This requires math.js to expose a named export called
// multiply and the file path must be correct.


// MISTAKE 4:
//
// Using import/export in a .js file without appropriate
// module configuration can produce a module-related error.
//
// FIX:
// Configure "type": "module" or use .mjs for ESM.
// Use .cjs for explicit CommonJS.


/*
============================================================
11. INTERVIEW QUESTIONS
============================================================

Q1. What is a module?
A reusable file that can expose functionality to other files.

Q2. What is CommonJS?
A module system that commonly uses require() and module.exports.

Q3. What are ES Modules?
The standard JavaScript module system using import and export.

Q4. What is the difference between require() and import?
require() is CommonJS syntax; import is ES Module syntax.

Q5. What is the difference between named and default exports?
Named exports are imported by their exported names.
Default exports can be imported under a chosen local name.

Q6. What does "type": "module" do?
It makes .js files in the relevant package scope use ESM.

Q7. What is the purpose of module.exports?
It specifies the value exposed by a CommonJS module.

============================================================
END OF MODULE 03
NEXT MODULE: BUILT-IN NODE.JS MODULES
(path, os, process)
============================================================
*/


// ==========================================================
// 12. RUNNABLE SELF-CONTAINED EXAMPLE
// ==========================================================

// This example runs directly as part of this revision file.
// It does not need another file or an import.

const localMultiply = (a, b) => a * b;

console.log("Multiplication:", localMultiply(5, 3));
console.log("Name: Rudra");
console.log("Node.js version:", process.version);

