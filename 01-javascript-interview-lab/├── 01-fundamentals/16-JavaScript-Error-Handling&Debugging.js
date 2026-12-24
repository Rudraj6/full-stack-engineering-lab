// //Q1:-
// // Ab tum ek function checkBalance(balance) banao:
// // - Agar balance zero se kam ho, toh throw new Error("Invalid balance") use karo.
// // - Otherwise, "Valid balance" return karo.
// // - try...catch mein function ko checkBalance(-100) ke saath call karo.
// // - catch mein error ka message print karo.



// const checkBalance = (Balance) => {
//     if(Balance<0){
//         throw new Error("Invalid balance");
//     }else{
//     return "Valid balance";
//     }
   

// } 

// try {
//     console.log(checkBalance(100));
// } catch (e) {
//     console.log(e.message);
// }



 
       //*****  Q2.*/
// Requirements:
// 1. divide(a, b) function banao.
// 2. Agar b === 0, toh error throw karo:
//    "Cannot divide by zero"
// 3. Otherwise, a / b return karo.
// 4. try...catch mein divide(10, 0) call karo.
// 5. catch mein error.message print karo.


const divide = (a,b) => {
    if(b === 0){
        throw new Error("Cannot divide by zero"); 
    }
    return a/b;
};


try{
 console.log(divide(10,0));
} catch(e){
 
 console.log(e.message);
}




