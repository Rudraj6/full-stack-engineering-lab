/*
=========================================================
CHAPTER 19: CLOSURES IN JAVASCRIPT
=========================================================

FILE NAME: 19-closures.js

HOW TO RUN:
node 19-closures.js

TOPICS COVERED:
1. What is a closure?
2. Returning an inner function
3. Remembering and updating outer variables
4. Counter example
5. Closures and private variables
6. Updating a variable vs printing it
7. Independent closures
8. Interview questions and practice
*/


// =======================================================
// 1. WHAT IS A CLOSURE?
// =======================================================

/*
A closure happens when an inner function retains access
to variables from its outer (lexical) scope, even after
the outer function has finished executing.

In simple words:
The inner function remembers variables from the place
where it was created.
*/

function outerExample() {
    let name = "Rudra";

    function innerExample() {
        console.log("Hello, " + name);
    }

    return innerExample;
}

const greet = outerExample();
greet();

// OUTPUT:
// Hello, Rudra

/*
STEP-BY-STEP:

1. outerExample() creates name = "Rudra".
2. innerExample() is defined inside outerExample().
3. return innerExample returns the function itself.
4. greet stores the returned function.
5. greet() executes innerExample().
6. innerExample can still access name.

IMPORTANT:
return innerExample   -> returns the function.
return innerExample() -> executes the function and returns
                         its result.
*/


// =======================================================
// 2. CLOSURE REMEMBERS AND UPDATES A VALUE
// =======================================================

/*
A closure can access and update a variable from its
outer function.
*/

function createCounterExample() {
    let count = 0;

    return function () {
        count += 1;
        console.log(count);
    };
}

const counterExample = createCounterExample();

counterExample();
counterExample();
counterExample();

// OUTPUT:
// 1
// 2
// 3

/*
EXPLANATION:

1. count starts at 0.
2. The outer function returns the inner function.
3. The first call increases count to 1.
4. The second call increases count to 2.
5. The third call increases count to 3.

The count variable is not reset on each call.
The returned function retains access to the same variable.
*/


// =======================================================
// 3. CLOSURES AND PRIVATE VARIABLES
// =======================================================

/*
Closures can help keep data private from direct access.

The inner functions can access balance, but balance is
not automatically a property of the returned object.
*/

function createBankAccount() {
    let balance = 1000;

    return {
        deposit: function (amount) {
            balance += amount;
        },

        checkBalance: function () {
            console.log("Current balance: " + balance);
        }
    };
}

const account = createBankAccount();

account.deposit(500);
account.checkBalance();

console.log("Direct account.balance access:", account.balance);

// OUTPUT:
// Current balance: 1500
// Direct account.balance access: undefined

/*
EXPLANATION:

1. balance starts at 1000.
2. deposit(500) adds 500 to balance.
3. checkBalance() prints the updated balance: 1500.
4. account.balance is undefined because balance is not
   a property directly stored on the account object.

The closure gives the returned methods access to balance.
It does not automatically create account.balance.
*/


// =======================================================
// 4. UPDATING A VALUE IS NOT THE SAME AS PRINTING IT
// =======================================================

/*
Changing a variable does not automatically print it.
console.log() is used to display a value.
*/

function createMessageUpdater() {
    let message = "Hello";

    return function () {
        message = "Welcome";
    };
}

const updateMessage = createMessageUpdater();

updateMessage();
console.log("The update function ran.");

// OUTPUT:
// The update function ran.

/*
EXPLANATION:

updateMessage() changes message to "Welcome".
But the inner function has no console.log(message).
Therefore, "Welcome" is not printed.

If we add console.log(message) inside the inner function,
then calling updateMessage() will print "Welcome".
*/


// =======================================================
// 5. INDEPENDENT CLOSURES
// =======================================================

/*
Each call to createIndependentCounter() creates a separate
count variable and a separate closure.
*/

function createIndependentCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counterA = createIndependentCounter();
const counterB = createIndependentCounter();

counterA();
counterA();
counterB();
counterA();
counterB();

// OUTPUT:
// 1
// 2
// 1
// 3
// 2

/*
EXPLANATION:

counterA has its own count variable.
counterB has a different count variable.

Calling counterA does not change counterB's count.
Each closure remembers the variable created for it.
*/


// =======================================================
// 6. COMMON CLOSURE RULES
// =======================================================

/*
RULE 1:
An inner function can access variables from its outer scope.

RULE 2:
The outer function can finish executing while the returned
inner function retains access to the variables it needs.

RULE 3:
A closure can read and update an outer variable.

RULE 4:
Updating a variable does not automatically print it.
Use console.log() to display the value.

RULE 5:
A variable inside a function does not automatically become
a property of an object returned by that function.

RULE 6:
Separate calls to a function that creates closures can
have separate remembered variables.

RULE 7:
A closure is based on lexical scope: where the function is
defined, not simply where it is later called.
*/


// =======================================================
// 7. INTERVIEW QUICK REVISION
// =======================================================

/*
Q1. What is a closure?

A. A function together with its retained access to
   variables from its surrounding lexical scope.


Q2. Why does the counter keep increasing?

A. The returned inner function retains access to the same
   count variable and updates it on each call.


Q3. Does returning an inner function execute it?

A. No. return inner returns the function.
   Calling inner() executes it.


Q4. Why is account.balance undefined?

A. balance is a local variable inside createBankAccount(),
   not a property of the returned account object.


Q5. Does changing a variable automatically print it?

A. No. Use console.log() to print it.


Q6. Can two counters have different values?

A. Yes. Each call to the counter-creating function creates
   a separate variable and closure.
*/


// =======================================================
// 8. PRACTICE QUESTIONS
// =======================================================

/*
QUESTION 1: Predict the output.

function outer() {
    let number = 10;

    return function () {
        number += 5;
        console.log(number);
    };
}

const result = outer();
result();
result();

EXPECTED OUTPUT:
15
20


QUESTION 2: Predict the output.

function makeGreeting() {
    let message = "Hello";

    return function () {
        console.log(message);
    };
}

const greeting = makeGreeting();
greeting();

EXPECTED OUTPUT:
Hello


QUESTION 3: Why is object.secret undefined?

function setup() {
    let secret = "private";

    return {
        showSecret: function () {
            console.log(secret);
        }
    };
}

const object = setup();

object.showSecret();
console.log(object.secret);

EXPECTED OUTPUT:
private
undefined


PRACTICE:
1. Change the counter to increase by 2 each time.
2. Create a function that remembers a username.
3. Create two counters and check whether their values
   affect each other.
4. Add console.log() to the message updater example.
*/


// =======================================================
// END OF CHAPTER 19: CLOSURES
// =======================================================