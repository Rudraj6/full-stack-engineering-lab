// Write a program with three separate experiments:
// 1. var experiment: Print a variable before its assignment, then assign it a value and print it again.
// 2. Function declaration experiment: Call a function before its declaration and observe the output.
// 3. let experiment: Attempt to print a let variable before its declaration. Observe the ReferenceError, then comment out that line and run the file again.


console.log(name);
var name ="rudra";

greet();

function greet(){
    console.log("hello");
}

// console.log(age);

let age = 55;

console.log(age);