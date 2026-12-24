// Create this file in your 01-fundamentals folder. Try it yourself before asking for the solution.
// 1. Create a string variable named userEmail with the value "  RUDRA@EXAMPLE.COM  ".
// 2. Remove surrounding spaces and convert the email to lowercase.
// 3. Check whether the cleaned email includes "example".
// 4. Create the string "JavaScript Developer" and extract "JavaScript" using slice().
// 5. Split "React,Node, MongoDB" using commas into an array.
// 6. Convert "499.99" into a number using Number().
// 7. Convert "42.8" to an integer using parseInt().
// 8. Print the results of Math.round(4.6), Math.floor(4.6), and Math.ceil(4.1).
// 9. Print every result with a descriptive label.


//Q1.
const userEmail = "   RUDRA@EXAMPLE.COM ";

//Q2.
const cleanemail= (userEmail.trim()).toLowerCase()
console.log(cleanemail);

//Q3.
if(cleanemail.includes("example")){
    console.log("yes  the element exist!");
};

//Q4.
const string = "JavaScript Developer";
console.log(string.slice(0,10));

//Q5
const technologies = "React,Node, MongoDB";
console.log((technologies.split(",")).map(t => t.trim()));

//Q6
console.log(Number("499.99"));

//Q7
console.log(parseInt("42.8"));

//Q8.
console.log(Math.round(4.6), Math.floor(4.6), Math.ceil(4.1));

