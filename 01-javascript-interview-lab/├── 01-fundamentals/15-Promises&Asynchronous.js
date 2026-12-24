// Requirements:
// 1. getPrice() naam ka async function banao.
// 2. Uske andar await Promise.resolve(500) se price lo.
// 3. Price mein 18% add karke final amount return karo.
// 4. getPrice().then(...) use karke final amount print karo.
// Expected output: 590



    ///***Solution */

// async function getPrice() {
//     const price = await Promise.resolve(500);

//     const Fianl_price = 1.18 * price;

//     return Fianl_price;

    
// }

// getPrice().then((p)=>{
//     console.log(p);
// });



   
    ///***Q2 */

// Next practice — ab tum khud code likho
// Ek async function getUser() banao:
// 1. try...catch use karo.
// 2. try ke andar await Promise.reject("User not found") likho.
// 3. catch ke andar "Error:" ke saath error message print karo.
// 4. Function ko call karo.
// Expected output:
// Error: User not found


// const getUser = async () => {
//  try {
//     await Promise.reject("User not Found");
//  } catch (error) {
//     console.log("Error:" +error);
//  }
// };

// getUser();


  

   //Q3.
// Ek async function fetchUser() banao:
// 1. try...catch use karo.
// 2. try ke andar await Promise.resolve("Rudra") se naam receive karo.
// 3. Naam ko print karo.
// 4. catch mein error print karo.
// 5. Function ko call karo.
// Expected output:
// Rudra   





// const fetchUser = async () =>{
//     try {        
//        const user = await Promise.reject("Rudra");
//        console.log(user);
//     } catch (error) {
//         console.log(error+ "user not found")
        
//     }

// }

// fetchUser();

