# strings numbers — Revision Notes

## Topic overview
This module is represented by the source material listed below. Use this page with those examples: it follows the repository's implementation and labels broader details as context where needed.

## Source material inspected
- `12-strings-numbers.js` (lesson/example)

Relevant opening material:
```js
// Create this file in your 01-fundamentals folder. Try it yourself before asking for the solution.
// 1. Create a string variable named userEmail with the value "  RUDRA@EXAMPLE.COM  ".
// 2. Remove surrounding spaces and convert the email to lowercase.
// 3. Check whether the cleaned email includes "example".
// 4. Create the string "JavaScript Developer" and extract "JavaScript" using slice().
// 5. Split "React,Node, MongoDB" using commas into an array.
// 6. Convert "499.99" into a number using Number().
// 7. Convert "42.8" to an integer using parseInt().
// 8. Print the results of Math.round(4.6), Math.floor(4.6), and Math.ceil(4.1).
// 9. Print every result with a descriptive label.


//Q1.
const userEmail = "   RUDRA@EXAMPLE.COM ";

//Q2.
const cleanemail= (userEmail.trim()).toLowerCase()
console.log(cleanemail);

//Q3.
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
