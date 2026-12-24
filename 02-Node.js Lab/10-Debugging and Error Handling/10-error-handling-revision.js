
/*
MODULE 10: ERROR HANDLING

try       -> code that might fail
catch     -> handle a thrown error
throw     -> create and throw an error
finally   -> run cleanup code regardless of success/failure
*/

// Example 1: Handle invalid JSON
try {
    const user = JSON.parse("{invalid json}");
    console.log(user);
} catch (error) {
    console.error("Invalid JSON:", error.message);
}

// Example 2: Throw a custom error
function getUsername(user) {
    if (!user || !user.name) {
        throw new Error("Username is required");
    }

    return user.name;
}

try {
    console.log(getUsername(null));
} catch (error) {
    console.error("Validation failed:", error.message);
}

// Example 3: Finally
try {
    console.log("Starting operation");
} catch (error) {
    console.error(error.message);
} finally {
    console.log("Operation finished");
}

/*
INTERVIEW QUICK NOTES

Q: What is try...catch?
A: A mechanism for handling exceptions.

Q: What does throw do?
A: Throws an error that can be caught by a handler.

Q: Does catch handle every asynchronous error?
A: No. For a rejected Promise, use await inside try/catch
   or handle it with .catch(). Detached callbacks need
   their own error handling.

Q: Why use finally?
A: For cleanup that should happen whether an operation
   succeeds or fails.

IMPORTANT:
Do not silently swallow errors. Log or propagate them
appropriately for the application.
*/
