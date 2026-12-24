// Your task is to write a program that:
// 1. Declares userAge as the number 25.
// 2. Declares inputAge as the string "25".
// 3. Compares these two values using both == and ===.
// 4. Compares null and undefined using both operators.
// 5. Prints each comparison with a descriptive label.


const userAge = 25;
const inputAge = "25";

console.log("losse equality:", userAge == inputAge);
console.log("Strict equality:", userAge === inputAge);

console.log("losse equality:", null == undefined);

console.log("Strict equality:", null === undefined);

