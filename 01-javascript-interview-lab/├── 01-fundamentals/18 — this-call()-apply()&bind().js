
/*
=========================================================
CHAPTER 18: THIS, CALL(), APPLY() AND BIND()
=========================================================

TOPICS COVERED:
1. Understanding this
2. call()
3. apply()
4. bind()
5. Difference between call(), apply() and bind()

Run this file using:
node 18-this-call-apply-bind.js
*/


// =======================================================
// 1. UNDERSTANDING THIS
// =======================================================

/*
WHAT IS THIS?

'this' refers to the object associated with a function call.

When a regular function is called as an object method,
'this' refers to the object before the dot.

Example:
user.greet()

Here, 'user' is the object calling greet().
Therefore, this refers to user.
*/

const user = {
    name: "Rudra",

    greet: function () {
        console.log("Hello, " + this.name);
    }
};

user.greet();

// OUTPUT:
// Hello, Rudra


// =======================================================
// 2. USING CALL()
// =======================================================

/*
WHAT IS call()?

call() immediately executes a function.

Syntax:
functionName.call(thisObject, argument1, argument2, ...)

- First argument: object to use as 'this'.
- Remaining arguments: passed individually to the function.

IMPORTANT:
call() does not require the function to be a method
of the object. We can borrow a function for another object.
*/

const user1 = {
    name: "Rudra"
};

const user2 = {
    name: "Amit"
};

function introduce(city, age) {
    console.log(
        this.name + " lives in " + city +
        " and is " + age + " years old."
    );
}

introduce.call(user1, "Thane", 22);
introduce.call(user2, "Mumbai", 25);

// OUTPUT:
// Rudra lives in Thane and is 22 years old.
// Amit lives in Mumbai and is 25 years old.

/*
EXPLANATION:

introduce.call(user1, "Thane", 22)

1. this is set to user1.
2. this.name becomes "Rudra".
3. "Thane" is passed to city.
4. 22 is passed to age.
5. The function executes immediately.

The same function can work with different objects
without rewriting the function.
*/


// =======================================================
// 3. USING APPLY()
// =======================================================

/*
WHAT IS apply()?

apply() also immediately executes a function.

Syntax:
functionName.apply(thisObject, [argument1, argument2, ...])

- First argument: object to use as 'this'.
- Second argument: array containing function arguments.

MAIN DIFFERENCE FROM call():
call()  -> arguments are passed individually.
apply() -> arguments are passed in an array.
*/

const person = {
    name: "Rudra"
};

function showDetails(city, profession) {
    console.log(
        this.name + " lives in " + city +
        " and works as a " + profession + "."
    );
}

showDetails.apply(person, ["Thane", "Developer"]);

// OUTPUT:
// Rudra lives in Thane and works as a Developer.

/*
EXPLANATION:

showDetails.apply(person, ["Thane", "Developer"])

1. this refers to person.
2. this.name gives "Rudra".
3. The first array element goes to city.
4. The second array element goes to profession.
5. The function executes immediately.

NOTE:
The arguments array is unpacked into the function's
parameters. The function does not receive the entire
array as its city argument.
*/


// =======================================================
// 4. USING BIND()
// =======================================================

/*
WHAT IS bind()?

bind() creates and returns a NEW function with 'this'
set to the specified object.

Syntax:
const newFunction = functionName.bind(thisObject);

The returned function can be executed later.

IMPORTANT:
bind() does not immediately execute the original function.
*/

const employee = {
    name: "Rudra"
};

function greetEmployee(city) {
    console.log(this.name + " lives in " + city);
}

const boundGreet = greetEmployee.bind(employee, "Thane");

boundGreet();

// OUTPUT:
// Rudra lives in Thane

/*
EXPLANATION:

const boundGreet = greetEmployee.bind(employee, "Thane")

1. bind() creates a new function.
2. That function uses employee as 'this'.
3. "Thane" is saved as the city argument.
4. Nothing is printed when bind() is called.
5. boundGreet() executes the returned function.

You can call boundGreet() again later.
The bound function continues to use employee as 'this'.
*/


// =======================================================
// 5. CALL(), APPLY() AND BIND() SIDE BY SIDE
// =======================================================

/*
The following example uses the same function with
all three methods.
*/

const personDetails = {
    name: "Rudra"
};

function describe(city) {
    console.log(this.name + " lives in " + city);
}

// CALL: execute immediately; pass arguments individually.
describe.call(personDetails, "Thane");

// APPLY: execute immediately; pass arguments in an array.
describe.apply(personDetails, ["Mumbai"]);

// BIND: create a new function; execute it separately.
const describeLater = describe.bind(personDetails, "Pune");
describeLater();

// OUTPUT:
// Rudra lives in Thane
// Rudra lives in Mumbai
// Rudra lives in Pune


// =======================================================
// 6. QUICK REVISION: KEY DIFFERENCES
// =======================================================

/*
METHOD    | EXECUTION            | ARGUMENTS
----------|----------------------|--------------------------
call()    | Immediately          | Individually
apply()   | Immediately          | In an array
bind()    | Later, when called   | Individually or preset

REMEMBER:

call()  -> Call now.
apply() -> Call now, with arguments in an array.
bind()  -> Bind now, call later.

All three methods can set 'this' for a regular function.

CAUTION:
Arrow functions have their own special rules for 'this'.
call(), apply() and bind() cannot change an arrow function's
lexical 'this'. The examples above use regular functions.
*/


// =======================================================
// END OF CHAPTER 18 REVISION
// =======================================================
