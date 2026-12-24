// Write a program that:
// 1. Defines a function named calculateDiscountedPrice that accepts price and discountPercent.
// 2. Calculates the discount amount and subtracts it from the original price.
// 3. Returns the final price instead of printing it inside the function.
// 4. Calls the function with price = 1000 and discountPercent = 10.
// 5. Prints the returned result with a descriptive label.
// 6. Calls the function again with different values to demonstrate reusability.


function calculateDiscountedPrice(price, discountPercent) {

   let discount = price * (discountPercent/100);
    return  price - discount;
};

let firstPrice = calculateDiscountedPrice(1000,10);
console.log(firstPrice);

let secondPrice = calculateDiscountedPrice(1000,20);
console.log(secondPrice);