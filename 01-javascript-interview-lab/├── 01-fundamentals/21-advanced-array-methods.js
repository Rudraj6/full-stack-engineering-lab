
/*
=========================================================
CHAPTER 21: ADVANCED ARRAY METHODS
=========================================================

FILE NAME:
21-advanced-array-methods.js

HOW TO RUN:
node 21-advanced-array-methods.js

TOPICS COVERED:
1. map()
2. filter()
3. find()
4. reduce()
5. some()
6. every()
7. Object.keys()
8. Object.values()
9. Object.entries()
10. Chaining array methods
*/


// =======================================================
// 1. map() — TRANSFORM EACH ELEMENT
// =======================================================

/*
map() runs a callback for each array element and returns
a new array containing the callback's results.

Use it when you want to transform every item.
The original array is not changed by map() itself.
*/

const prices = [100, 200, 300];

const updatedPrices = prices.map(price => price + 100);

console.log("Updated prices:", updatedPrices);

// OUTPUT:
// Updated prices: [200, 300, 400]


// Example: Extract names from objects.

const users = [
    { name: "Rudra", age: 22 },
    { name: "Amit", age: 24 },
    { name: "Priya", age: 23 }
];

const names = users.map(user => user.name);

console.log("User names:", names);

// OUTPUT:
// User names: [ 'Rudra', 'Amit', 'Priya' ]


// =======================================================
// 2. filter() — SELECT MATCHING ELEMENTS
// =======================================================

/*
filter() returns a new array containing only elements
for which the callback returns true.
*/

const salaries = [20000, 35000, 50000, 25000];

const selectedSalaries = salaries.filter(
    salary => salary >= 30000
);

console.log("Selected salaries:", selectedSalaries);

// OUTPUT:
// Selected salaries: [35000, 50000]


// =======================================================
// 3. find() — FIND THE FIRST MATCH
// =======================================================

/*
find() returns the first element that matches the condition.

If no element matches, find() returns undefined.
*/

const employees = [
    { id: 1, name: "Rudra" },
    { id: 2, name: "Amit" },
    { id: 3, name: "Priya" }
];

const foundEmployee = employees.find(
    employee => employee.id === 2
);

console.log("Found employee:", foundEmployee);

// OUTPUT:
// Found employee: { id: 2, name: 'Amit' }

/*
filter() -> returns an array of all matching elements.
find()   -> returns only the first matching element.
*/


// =======================================================
// 4. reduce() — COMBINE ELEMENTS INTO ONE RESULT
// =======================================================

/*
reduce() processes array elements and accumulates a result.

Syntax:
array.reduce((accumulator, currentElement) => {
    return updatedAccumulator;
}, initialValue);

The initial value is the starting accumulator.
*/

const cart = [500, 250, 150];

const total = cart.reduce(
    (sum, price) => sum + price,
    0
);

console.log("Cart total:", total);

// OUTPUT:
// Cart total: 900

/*
EXPLANATION:

Start with sum = 0.
Add 500 -> sum = 500.
Add 250 -> sum = 750.
Add 150 -> sum = 900.

The final accumulated value is 900.
*/


// =======================================================
// 5. some() — DOES AT LEAST ONE ELEMENT MATCH?
// =======================================================

/*
some() returns true if at least one element satisfies
the condition. Otherwise, it returns false.
*/

const marks1 = [35, 42, 28, 60];

const hasFailed = marks1.some(mark => mark < 35);

console.log("Has a mark below 35:", hasFailed);

// OUTPUT:
// Has a mark below 35: true


// =======================================================
// 6. every() — DO ALL ELEMENTS MATCH?
// =======================================================

/*
every() returns true only if all elements satisfy
the condition. Otherwise, it returns false.
*/

const marks2 = [45, 55, 60, 70];

const allPassed = marks2.every(mark => mark >= 35);

console.log("All marks are passing:", allPassed);

// OUTPUT:
// All marks are passing: true


// =======================================================
// 7. OBJECT.KEYS() — GET PROPERTY NAMES
// =======================================================

/*
Object.keys() returns an array of an object's own
enumerable string-keyed property names.
*/

const user = {
    name: "Rudra",
    role: "Developer",
    age: 22
};

console.log("Object keys:", Object.keys(user));

// OUTPUT:
// Object keys: [ 'name', 'role', 'age' ]


// =======================================================
// 8. OBJECT.VALUES() — GET PROPERTY VALUES
// =======================================================

/*
Object.values() returns an array of an object's own
enumerable string-keyed property values.
*/

console.log("Object values:", Object.values(user));

// OUTPUT:
// Object values: [ 'Rudra', 'Developer', 22 ]


// =======================================================
// 9. OBJECT.ENTRIES() — GET KEY-VALUE PAIRS
// =======================================================

/*
Object.entries() returns an array of [key, value] pairs.
*/

console.log("Object entries:", Object.entries(user));

// OUTPUT:
// Object entries: [
//   [ 'name', 'Rudra' ],
//   [ 'role', 'Developer' ],
//   [ 'age', 22 ]
// ]


// =======================================================
// 10. CHAINING filter() AND map()
// =======================================================

/*
The output of one array method can become the input
of the next method.
*/

const numbers = [10, 20, 30, 40];

const result = numbers
    .filter(num => num >= 20)
    .map(num => num / 10);

console.log("Chained result:", result);

// OUTPUT:
// Chained result: [2, 3, 4]

/*
STEP 1:
filter() returns [20, 30, 40].

STEP 2:
map() divides each remaining number by 10.

FINAL RESULT:
[2, 3, 4]
*/


// =======================================================
// 11. PRACTICAL EMPLOYEE SALARY REPORT
// =======================================================

/*
TASK:
1. Select employees earning 30000 or more.
2. Extract their names.
3. Calculate their combined salary.
*/

const companyEmployees = [
    { name: "Rudra", salary: 25000 },
    { name: "Amit", salary: 40000 },
    { name: "Priya", salary: 35000 },
    { name: "Neha", salary: 20000 }
];

const highEarners = companyEmployees.filter(
    employee => employee.salary >= 30000
);

const highEarnerNames = highEarners.map(
    employee => employee.name
);

const totalSalary = highEarners.reduce(
    (sum, employee) => sum + employee.salary,
    0
);

console.log("Qualified employees:", highEarnerNames);
console.log("Total salary:", totalSalary);

// OUTPUT:
// Qualified employees: [ 'Amit', 'Priya' ]
// Total salary: 75000

/*
IMPORTANT REDUCE LESSON:

Each employee is an object.
employee.salary accesses the numeric salary property.

Correct:
sum + employee.salary

Incorrect for calculating salary:
sum + employee

The incorrect version adds an object instead of its
numeric salary, which can produce an unexpected result.
*/


// =======================================================
// 12. QUICK INTERVIEW REVISION
// =======================================================

/*
map()     -> Transforms each element; returns a new array.
filter()  -> Returns an array of matching elements.
find()    -> Returns the first matching element or undefined.
reduce()  -> Accumulates array elements into one result.
some()    -> Returns true if at least one element matches.
every()   -> Returns true only if all elements match.

Object.keys()    -> Array of property names.
Object.values()  -> Array of property values.
Object.entries() -> Array of [key, value] pairs.

REMEMBER:
some() and every() return booleans.
map() and filter() return arrays.
find() returns an element or undefined.
reduce() returns the final accumulated result.
*/


// =======================================================
// END OF CHAPTER 21
// =======================================================
