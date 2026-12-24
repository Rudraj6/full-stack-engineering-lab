// Write a program that:
// 1. Declares a global variable called storeName.
// 2. Creates a function called showStoreDetails.
// 3. Declares a function-local variable called storeLocation inside the function.
// 4. Prints both variables inside the function.
// 5. Creates an if block with a let variable called offerMessage and prints it inside the block.
// 6. After the block, try to print offerMessage again. Observe the error.
// 7. Comment out the line causing the error and run the program again so you can inspect the other output.

let storeName = "jha store";


function showStoreDetails(){
 let storeLocation = "largma, bihar";

 console.log(storeLocation, storeName);
}

showStoreDetails();

if(true){
    let offerMessage= "50% discount";
    console.log(offerMessage);
}

// console.log(offerMessage);