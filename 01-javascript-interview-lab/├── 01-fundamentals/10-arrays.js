// Write a program that:
// 1. Creates an array named productPrices containing 120, 250, 80, 400, and 150.
// 2. Prints the first and last elements.
// 3. Prints the array's length.
// 4. Adds 300 using push() and removes the last element using pop().
// 5. Uses filter() to create an array containing only prices greater than 150.
// 6. Uses map() to create a new array with every price increased by 10%.
// 7. Uses reduce() to calculate the sum of all prices in the original array.
// 8. Prints each result with a descriptive label.


// Q1
const productPrices = [120, 250, 80, 400,150];


// Q2
console.log(productPrices[0], productPrices[productPrices.length-1]);


// Q3
console.log(productPrices.length);

//Q4.
productPrices.push(300);
productPrices.pop();


console.log(productPrices);


//Q5.
const HighValueItem =productPrices.filter(productPrices =>productPrices >150);

console.log(HighValueItem);

//Q6.
const updatedPrice = productPrices.map(productPrice => Math.round(productPrice * 1.1*100)/100);

console.log(updatedPrice);

//Q7.
const TotalAmount = productPrices.reduce((Sum, productPrice) => Sum += productPrice);

console.log(TotalAmount);





