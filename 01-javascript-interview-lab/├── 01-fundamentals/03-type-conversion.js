// 4. Your coding task — 03-type-conversion.js
// Now apply the concept yourself. Create this file inside your existing 01-fundamentals folder.
// Requirements:
// 1. Declare itemPrice with the string value "250".
// 2. Declare quantity with the numeric value 4.
// 3. Print the result of adding itemPrice + quantity.
// 4. Convert itemPrice into a number using Number() and store it in a new variable.
// 5. Multiply the converted price by quantity.
// 6. Print both results and their types.
// 7. Print the result of Boolean("false").



let itemPrice = "250";

let quantity = 4;

console.log(itemPrice + quantity);

let new_itemPrice = Number(itemPrice);

let xyz = new_itemPrice * quantity;

console.log(typeof new_itemPrice, new_itemPrice);

console.log(typeof xyz, xyz);

console.log(Boolean("false"));