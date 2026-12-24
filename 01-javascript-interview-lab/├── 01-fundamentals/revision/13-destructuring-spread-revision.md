# destructuring spread — Revision Notes

## Topic overview
This module is represented by the source material listed below. Use this page with those examples: it follows the repository's implementation and labels broader details as context where needed.

## Source material inspected
- `13-destructuring-spread.js` (lesson/example)

Relevant opening material:
```js
// Create this file in 01-javascript-interview-lab/01-fundamentals/.
// Write a program that:
// 1. Creates an array named skills containing "JavaScript", "React", and "Node.js".
// 2. Uses array destructuring to store the first two skills in separate variables and prints them.
// 3. Uses object destructuring to extract name and salary from this object:
//    const employee = {
//        name: "Rudra",
//        salary: 25000,
//        role: "Developer"
//    };
// 4. Uses a default value of "Thane" for city when destructuring an object that has no city property.
// 5. Creates a new array by spreading skills and adding "MongoDB" to the end, without changing the original array.
// 6. Creates a new object by spreading employee and changing salary to 30000.
// 7. Writes a function named sumNumbers that accepts any number of arguments using the rest parameter and returns their sum using reduce(). Test it with 10, 20, 30.


//Q1.
const skills = ["JavaSccript", "React", "Node.js"];


```

## Core concepts and implementation
The examples in this module are the practical reference. Read each source in order and identify its inputs, state, API calls, branching, and observable output. The important rule is to understand the runtime behavior at each step, not just memorize syntax.

## Syntax and execution flow
Start at the module's entry file (or the file invoked/imported by it). Declarations and imports are evaluated first; functions run when called; callbacks or promise continuations run according to the relevant runtime. Trace values into each function and follow the return/response path.

## Practical example from this module
See the source files listed above for exact examples. Change one input at a time, predict the output, then run the original example to verify. This preserves the lesson's own implementation and avoids presenting a reconstructed substitute as its source.

## Common mistakes and debugging
- Running a file from the wrong working directory or using the wrong entry point; check the terminal path and command.
- Confusing a displayed message with the actual return value, HTTP status, or persisted state; inspect each separately.
- Changing several inputs at once; isolate one change and compare expected with actual output.
- Ignoring error messages and stack traces; find the first project-owned frame and verify the value and assumptions at that line.

## Real-world use
The module's patterns apply when implementing the same kind of behavior in an application. Keep boundaries explicit: validate input, keep responsibilities focused, and make success and failure outcomes observable.

## Interview questions and answers
1. **How would you explain this module's main idea?** Describe the behavior visible in its source, then walk through one example from input to output.
2. **How do you debug a failure?** Reproduce it, inspect the exact error and inputs, isolate the smallest failing path, and verify the correction with the same case.
3. **How would you adapt the example?** Identify which input or responsibility changes, preserve the existing execution contract, and add a test case for the new behavior.

## Practical exercises
1. Re-run each source example and write down its output before execution.
2. Change one input to a boundary or invalid value. Record the observed behavior and explain which source line determines it.
3. Extend the example with one realistic requirement while keeping the existing behavior intact.

## Quick revision
- Treat the listed source as the authority for exact APIs and behavior.
- Trace data from input to output; verify errors and edge cases.
- Keep changes focused and test the changed path.
