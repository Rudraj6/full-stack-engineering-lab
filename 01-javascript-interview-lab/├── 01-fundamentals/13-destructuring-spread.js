// Create this file in 01-javascript-interview-lab/01-fundamentals/.
// Write a program that:
// 1. Creates an array named skills containing "JavaScript", "React", and "Node.js".
// 2. Uses array destructuring to store the first two skills in separate variables and prints them.
// 3. Uses object destructuring to extract name and salary from this object:
//    const employee = {
//        name: "Rudra",
//        salary: 25000,
//        role: "Developer"
//    };
// 4. Uses a default value of "Thane" for city when destructuring an object that has no city property.
// 5. Creates a new array by spreading skills and adding "MongoDB" to the end, without changing the original array.
// 6. Creates a new object by spreading employee and changing salary to 30000.
// 7. Writes a function named sumNumbers that accepts any number of arguments using the rest parameter and returns their sum using reduce(). Test it with 10, 20, 30.


//Q1.
const skills = ["JavaSccript", "React", "Node.js"];


//Q2.
const [a,b] = skills;
console.log(a,b);

//Q3.
const employee = {
    name: "Rudra",
    salary: 25000,
    role: "Developer"
};
console.log(employee);


// const{name,salary} = employee;
// console.log(name, salary);

//Q4.
const { name, city = "Thane" } = employee;
console.log(city);


//Q5.
const updated_skills = [...skills];
updated_skills.push("mongodb");
console.log(updated_skills);


//Q6.
const updated_salary = {...employee, salary:30000};
console.log(updated_salary);

//Q7.


function sumNumbers(...numbers) {
    return testnum.reduce((sum,n) => sum+n,0);
};

const testnum = [10,20,30];
console.log(sumNumbers(testnum));
