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


console.log(result); console.log(result1);


//#5.

const array =  [10, 20, 30, 40];

array.forEach((n)=>console.log(n));

//#6.

console.log(array.filter( (n) => n >20 ));

//#7.

setTimeout(()=> console.log("Task completed"),1000);