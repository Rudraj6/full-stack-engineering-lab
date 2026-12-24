# callbacks — Revision Notes

## Topic overview
This module is represented by the source material listed below. Use this page with those examples: it follows the repository's implementation and labels broader details as context where needed.

## Source material inspected
- `14-callbacks.js` (lesson/example)

Relevant opening material:
```js
// Write the code yourself using what you've learned:
// 1. Create a function named calculate that accepts two numbers and a callback.
// 2. Inside calculate, pass both numbers to the callback and return the callback's result.
// 3. Call calculate(10, 5, ...) with an arrow function that adds the numbers.
// 4. Call it again with an arrow function that multiplies the numbers.
// 5. Create an array [10, 20, 30, 40] and use forEach() to print each number.
// 6. Use filter() with a callback to create an array containing numbers greater than 20.
// 7. Use setTimeout() to print "Task completed" after one second.
// Run the file:



const calculate = (a,b, callback) => {
 return callback(a,b);
};

const result = calculate(10,5 , (a,b)=>a+b);
const result1 = calculate(10,5 , (a,b)=>a*b);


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
