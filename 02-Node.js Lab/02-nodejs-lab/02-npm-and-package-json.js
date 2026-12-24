
/*
============================================================
FULL STACK ENGINEERING LAB
SECTION 02: NODE.JS LAB
MODULE 02: NPM AND PACKAGE.JSON
============================================================

TOPICS:
1. Node.js vs npm
2. package.json
3. npm init -y
4. npm Scripts
5. Dependencies vs devDependencies
6. package-lock.json and node_modules
7. Common npm Commands
8. Practical Example
9. Interview Questions

RUN:
node 02-npm-and-package-json.js
============================================================
*/


// ==========================================================
// 1. NODE.JS VS NPM
// ==========================================================

// Node.js executes JavaScript outside the browser.
//
// npm is the package manager commonly included with
// Node.js installations.
//
// Check the versions in your terminal:
//
// node --version
// npm --version

console.log("My name is Rudra");
console.log("Node.js version:", process.version);


// ==========================================================
// 2. WHAT IS package.json?
// ==========================================================

// package.json stores project metadata and configuration.
//
// It can include:
// - Project name
// - Project version
// - Entry-point metadata
// - npm scripts
// - Dependencies
// - Development dependencies
// - Module configuration

// Create a default package.json:
//
// npm init -y


// ==========================================================
// 3. IMPORTANT package.json FIELDS
// ==========================================================

// Example package.json:
//
// {
//   "name": "02-nodejs-lab",
//   "version": "1.0.0",
//   "main": "index.js",
//   "scripts": {
//     "start": "node index.js",
//     "dev": "node --watch index.js"
//   },
//   "dependencies": {},
//   "devDependencies": {}
// }
//
// Notes:
//
// name:
// Project/package name.
//
// version:
// Current project version.
//
// main:
// Traditional entry-point metadata. It does not automatically
// determine how every Node.js application is launched.
//
// scripts:
// Custom commands that can be run through npm.
//
// dependencies:
// Packages required by the application.
//
// devDependencies:
// Packages primarily used during development.


// ==========================================================
// 4. NPM SCRIPTS
// ==========================================================

// Example scripts in package.json:
//
// "scripts": {
//   "start": "node index.js",
//   "dev": "node --watch index.js"
// }
//
// Run the start script:
//
// npm start
//
// Run the dev script:
//
// npm run dev
//
// npm start is a special shorthand.
// Other custom scripts are generally run using npm run <name>.
//
// node --watch restarts the Node.js process when watched files
// change. It is available in modern Node.js versions.


// ==========================================================
// 5. DEPENDENCIES VS DEVDEPENDENCIES
// ==========================================================

// Install a production dependency:
//
// npm install express
//
// Express is added to dependencies.
//
// Install a development dependency:
//
// npm install --save-dev nodemon
//
// Nodemon is added to devDependencies.
//
// Remove a package:
//
// npm uninstall express
//
// Note:
// Installing a package also commonly creates or updates
// node_modules and package-lock.json.


// ==========================================================
// 6. package-lock.json AND node_modules
// ==========================================================

// package-lock.json:
// Records the resolved dependency tree and versions to help
// reproduce consistent installations.
//
// node_modules:
// Directory where npm installs packages.
//
// Install dependencies already listed in package.json:
//
// npm install
//
// In a suitable clean deployment or CI environment,
// npm ci installs from the lockfile and requires the lockfile
// to match the package.json declarations.
//
// Do not manually edit package-lock.json.


/*
============================================================
7. COMMON NPM COMMANDS
============================================================

Check Node.js version:
node --version

Check npm version:
npm --version

Initialize a project:
npm init -y

Install a package:
npm install express

Install a development tool:
npm install --save-dev nodemon

Run the start script:
npm start

Run a custom script:
npm run dev

Install declared dependencies:
npm install

Remove a package:
npm uninstall express
============================================================
*/


// ==========================================================
// 8. PRACTICAL EXAMPLE
// ==========================================================

// Example index.js:
//
// console.log("My name is Rudra");
// console.log("Node version:", process.version);
//
// Example package.json scripts:
//
// "scripts": {
//   "start": "node index.js",
//   "dev": "node --watch index.js"
// }
//
// When you run:
//
// npm start
//
// npm executes the configured command:
// node index.js


// ==========================================================
// 9. COMMON MISTAKES
// ==========================================================

// MISTAKE 1:
// Running npm start without a "start" script.
//
// FIX:
// Add "start": "node index.js" to package.json.


// MISTAKE 2:
// Forgetting to install a required package.
//
// FIX:
// Use npm install <package-name>.


// MISTAKE 3:
// Confusing npm with Node.js.
//
// FIX:
// Node.js executes JavaScript.
// npm manages packages and project scripts.


// MISTAKE 4:
// Assuming every project needs dependencies.
//
// FIX:
// A project can have no external dependencies at all.


// MISTAKE 5:
// Using npm run start instead of npm start.
//
// Both work when a start script exists.
// npm start is the conventional shorthand.


// ==========================================================
// 10. INTERVIEW QUESTIONS
// ==========================================================

// Q1. What is npm?
// A package manager used to install and manage JavaScript
// packages and execute project scripts.


// Q2. What is package.json?
// A project manifest containing metadata, scripts and
// dependency declarations.


// Q3. What does npm init -y do?
// Creates package.json using default answers.


// Q4. What is the difference between dependencies and
// devDependencies?
// dependencies are needed by the application;
// devDependencies are primarily development tools.


// Q5. What is package-lock.json?
// It records the resolved dependency tree for consistent
// installations.


// Q6. What does npm start do?
// Runs the configured start script in package.json.


// Q7. What does npm run dev do?
// Runs the custom dev script if it is defined.


// Q8. What is node_modules?
// The directory where npm installs project packages.


/*
============================================================
END OF MODULE 02

NEXT:
MODULE 03 — COMMONJS VS ES MODULES
============================================================
*/
