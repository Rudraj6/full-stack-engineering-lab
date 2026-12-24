# JavaScript Modules — Revision Notes

## Topic overview
The lesson separates reusable code from application entry points using the JavaScript module files in this folder. Modules make code easier to reuse and maintain by giving exports and imports explicit boundaries.

## Source material
- `17-JavaScript-Modules/app.js`
- `17-JavaScript-Modules/app2.js`
- `17-JavaScript-Modules/calculator.js`
- `17-JavaScript-Modules/user.js`

## Core concepts and syntax
Inspect the source files together: identify each exported value/function, then locate its import in the app files. CommonJS uses `module.exports`/`exports` with `require(...)`; ES modules use `export` and `import`. Follow the exact style used by each source file and ensure the project runtime is configured for it.

## Execution flow
The entry app imports a module, the runtime loads and evaluates that dependency, and the app calls the imported function or reads the imported value. A wrong path, mismatched export name, or incompatible module format fails before the intended operation.

## Common mistakes
- Mixing CommonJS and ES module syntax without compatible package/runtime settings.
- Misspelling a relative path or importing a name that was not exported.
- Expecting an imported module to run as an independent app when it only provides reusable exports.

## Interview questions
1. **Why use modules?** To separate responsibilities and expose only the values other files need.
2. **What must match in an import/export?** The module format, path, and exported binding name/default contract.

## Exercises
1. Trace one export from its declaration through the importing app to its output.
2. Add a small helper to an existing module and consume it from the app using the same module system.

## Quick revision
Find the entry file, trace imports to exports, and keep one module format consistent with the runtime configuration.
