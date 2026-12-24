
/*
MODULE 6: ASYNCHRONOUS JAVASCRIPT IN NODE.JS

1. Synchronous code executes in sequence.
2. setTimeout schedules a callback for later.
3. A Promise represents the eventual result of an operation.
4. async/await helps write asynchronous code clearly.
5. try/catch handles errors from awaited Promises.
*/

// Example 1: Synchronous vs asynchronous execution
console.log("First");

setTimeout(() => {
    console.log("Third");
}, 0);

console.log("Second");

// Output:
// First
// Second
// Third


// Example 2: Promise + async/await
function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Rudra" });
        }, 1000);
    });
}

async function main() {
    try {
        const user = await fetchUser();
        console.log("User:", user.name);
    } catch (error) {
        console.error("Failed to fetch user:", error.message);
    }
}

main();

/*
INTERVIEW QUICK NOTES

Q: What is a Promise?
A: An object representing the eventual success or failure
   of an asynchronous operation.

Q: What does async do?
A: It makes a function return a Promise.

Q: What does await do?
A: It pauses execution inside the async function until
   the Promise settles, without blocking the whole process.

Q: Why use try/catch with await?
A: To handle errors from rejected Promises.

Q: What is the difference between resolve and reject?
A: resolve fulfills a Promise; reject rejects it.

REAL-WORLD USE:
Database queries, API calls and asynchronous file operations.

IMPORTANT:
Do not assume that setTimeout(..., 0) runs immediately.
Its callback runs after the current synchronous code.
*/
