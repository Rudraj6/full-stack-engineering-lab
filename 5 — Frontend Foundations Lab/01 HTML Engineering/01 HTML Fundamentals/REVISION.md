# HTML Fundamentals — Revision Notes

## Topic overview
This module is represented by the source material listed below. Use this page with those examples: it follows the repository's implementation and labels broader details as context where needed.

## Source material inspected
- ``index.html`` — semantic portfolio structure, links, form controls, and required fields

## Core concepts and implementation
The examples in this module are the practical reference. Read each source in order and identify its inputs, state, API calls, branching, and observable output. Understand runtime behavior at each step rather than memorizing syntax.

## Syntax and execution flow
Start at the module entry file or the file invoked/imported by it. Declarations and imports are evaluated first; functions run when called; callbacks or promise continuations run according to the runtime. Trace values into each function and follow the return or response path.

## Practical example from this module
Use the listed source files for exact examples. Change one input at a time, predict the output, then run the example to verify. This preserves the lesson's own implementation.

## Common mistakes and debugging
- Running a file from the wrong working directory or using the wrong entry point; check the terminal path and command.
- Confusing a displayed message with a return value, HTTP status, or persisted state; inspect each separately.
- Changing several inputs at once; isolate one change and compare expected with actual output.
- Ignoring stack traces; find the first project-owned frame and verify the value and assumptions at that line.

## Real-world use
Apply the module's patterns to the same kind of application behavior. Keep boundaries explicit: validate input, focus responsibilities, and make success and failure outcomes observable.

## Interview questions and answers
1. **How would you explain the main idea?** Describe behavior visible in the source, then walk through one example from input to output.
2. **How do you debug a failure?** Reproduce it, inspect the error and inputs, isolate the failing path, and verify the correction with the same case.
3. **How would you adapt the example?** Identify which input or responsibility changes, preserve the execution contract, and add a case for the new behavior.

## Practical exercises
1. Predict each source example's output before execution.
2. Change one input to a boundary or invalid value. Record the behavior and identify the source line that determines it.
3. Extend the example with one realistic requirement while preserving existing behavior.

## Quick revision
- Treat listed sources as authority for exact APIs and behavior.
- Trace data from input to output; verify errors and edge cases.
- Keep changes focused and test the changed path.
