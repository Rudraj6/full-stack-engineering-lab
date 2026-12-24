// Write a program that:
// 1. Declares username as an empty string.
// 2. Declares cartItems as an empty array.
// 3. Declares discount as the number 0.
// 4. Declares isLoggedIn as false.
// 5. Uses an if/else condition to check username.
// 6. Uses an if/else condition to check cartItems.
// 7. Prints Boolean(discount) and Boolean(isLoggedIn).


const username = "";

const cartItems = [];

const discount = 0;

const isLoggedIn = false;


if(username){
    console.log("username exist");
}else{
    console.log("username is not exist");
}


if(cartItems){
    console.log("cartItem exist");
}else{
    console.log("cartItem is not exist");
}

console.log("Boolean of discount:",Boolean(discount),"Boolean of isLoggedIn:",Boolean(isLoggedIn));


