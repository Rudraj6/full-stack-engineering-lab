
//Q1.Ab practical coding task
// Tumhe do files ka code likhna hai.

// File 1: calculator.js
// - square naam ka named export banao, jo number ka square return kare.
// - cube naam ka default export banao, jo number ka cube return kare.
// File 2: app.js
// - Dono functions ko import karo.
// - square(4) aur cube(3) ko console.log() karo.


 

   //Answer:-
 import cube, { square } from "./calculator.js";

console.log(square(4));
console.log(cube(3));