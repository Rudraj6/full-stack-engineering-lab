
/*
=========================================================
CHAPTER 20: PROTOTYPES AND PROTOTYPAL INHERITANCE
=========================================================

FILE NAME:
20-prototypes-and-inheritance.js

HOW TO RUN:
node 20-prototypes-and-inheritance.js

TOPICS:
1. What is a prototype?
2. Prototype inheritance
3. How the prototype chain works
4. Object.create()
5. Own properties vs inherited properties
6. Prototype vs DOM methods
7. Interview quick revision
*/


// =======================================================
// 1. WHAT IS A PROTOTYPE?
// =======================================================

/*
A prototype is an object from which another object can
inherit properties and methods.

JavaScript checks an object's own properties first.
If a property is not found, JavaScript checks its prototype.
*/

const user = {
    name: "Rudra"
};

console.log(user.name);
console.log(user.toString());

// OUTPUT:
// Rudra
// [object Object]

/*
EXPLANATION:

name is an own property of user.

toString() was not defined directly inside user.
JavaScript finds it through the prototype chain.

That is why user.toString() works.
*/


// =======================================================
// 2. PROTOTYPAL INHERITANCE WITH A PRACTICAL EXAMPLE
// =======================================================

/*
Imagine a company system.

Every employee has a different name and role,
but employees can share a common introduce() method.

Object.create(employeeMethods) creates a new object
whose prototype is employeeMethods.
*/

const employeeMethods = {
    introduce: function () {
        console.log(
            `Hi, I am ${this.name}. My role is ${this.role}.`
        );
    }
};

const employee1 = Object.create(employeeMethods);

employee1.name = "Rudra";
employee1.role = "MERN Developer";

const employee2 = Object.create(employeeMethods);

employee2.name = "Amit";
employee2.role = "Frontend Developer";

employee1.introduce();
employee2.introduce();

// OUTPUT:
// Hi, I am Rudra. My role is MERN Developer.
// Hi, I am Amit. My role is Frontend Developer.

/*
EXPLANATION:

1. employeeMethods contains the shared introduce() method.
2. employee1 and employee2 are separate objects.
3. Each object has its own name and role.
4. Neither object defines introduce() directly.
5. JavaScript searches their prototypes and finds it
   inside employeeMethods.

The same method can be reused by both objects.

IMPORTANT:
The method is inherited; it is not copied automatically
as an own property onto each employee object.
*/


// =======================================================
// 3. OWN PROPERTIES VS INHERITED PROPERTIES
// =======================================================

const animal = {
    sound: "Bark"
};

const dog = Object.create(animal);

dog.name = "Tommy";

console.log(dog.name);
console.log(dog.sound);
console.log(dog.age);

// OUTPUT:
// Tommy
// Bark
// undefined

/*
EXPLANATION:

dog.name:
Found directly on dog -> "Tommy".

dog.sound:
Not found directly on dog.
Found on its prototype, animal -> "Bark".

dog.age:
Not found on dog or its prototype chain -> undefined.

This is the basic idea of the prototype chain.
*/


// =======================================================
// 4. HOW THE PROTOTYPE CHAIN WORKS
// =======================================================

/*
When JavaScript looks for a property:

1. Check the object itself.
2. If missing, check its prototype.
3. Continue searching up the prototype chain.
4. If the property is never found, return undefined.

For ordinary objects, the chain commonly leads to
Object.prototype and eventually null.
*/

const vehicle = {
    wheels: 4
};

const car = Object.create(vehicle);

car.brand = "Toyota";

console.log(car.brand);
console.log(car.wheels);
console.log(car.color);

// OUTPUT:
// Toyota
// 4
// undefined

/*
brand -> own property of car.
wheels -> inherited from vehicle.
color -> not found, so undefined.
*/


// =======================================================
// 5. CHECKING OWN PROPERTIES
// =======================================================

const parent = {
    role: "Developer"
};

const child = Object.create(parent);

child.name = "Rudra";

console.log(Object.hasOwn(child, "name"));
console.log(Object.hasOwn(child, "role"));
console.log("role" in child);

// OUTPUT:
// true
// false
// true

/*
EXPLANATION:

Object.hasOwn(child, "name")
Checks whether name belongs directly to child -> true.

Object.hasOwn(child, "role")
role is inherited, not an own property -> false.

"role" in child
Checks both own and inherited properties -> true.
*/


// =======================================================
// 6. OBJECT.CREATE() VS DOM METHODS
// =======================================================

/*
These methods have different purposes.

Object.create(prototype)
Creates a JavaScript object with the specified prototype.

document.createElement("div")
Creates a new HTML element in a browser.

document.querySelector(".card")
Selects the first matching existing HTML element.

IMPORTANT:
document.createElement() is not the same as Object.create().
querySelector() selects an element; it does not create one.

The document and DOM APIs are available in browsers,
not directly in a standard Node.js environment.
*/


// =======================================================
// 7. QUICK INTERVIEW REVISION
// =======================================================

/*
Q1. What is a prototype?

A. An object through which another object can inherit
   properties and methods.


Q2. What is prototypal inheritance?

A. An object can access properties or methods through
   its prototype chain.


Q3. What does Object.create(obj) do?

A. Creates a new object whose prototype is obj.


Q4. Why can dog.sound return "Bark" when dog has no
    own sound property?

A. JavaScript finds sound on dog's prototype.


Q5. What happens if a property is not found anywhere
    in the prototype chain?

A. Accessing that property returns undefined.


Q6. Is document.createElement() the same as Object.create()?

A. No. document.createElement() creates an HTML element.
   Object.create() creates a JavaScript object with
   a specified prototype.


Q7. Does JavaScript copy every inherited method onto
    the child object?

A. No. It can access inherited methods through the
   prototype chain without copying them as own properties.
*/


// =======================================================
// END OF CHAPTER 20
// =======================================================
