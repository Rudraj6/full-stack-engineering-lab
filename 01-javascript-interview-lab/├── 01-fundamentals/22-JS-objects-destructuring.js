
/*
===========================================================
CHAPTER 22: JAVASCRIPT OBJECTS AND DESTRUCTURING
===========================================================

Topics Covered:
1. Objects Revision
2. Object Destructuring
3. Nested Destructuring
4. Renaming Variables During Destructuring
5. Default Values in Destructuring
6. Spread Syntax (...)
7. Rest Syntax (...)
8. Optional Chaining (?.)
9. Shallow Copy and Nested Object Updates
10. Common Mistakes
11. Interview Questions

Run:
node 22-objects-and-destructuring.js
===========================================================
*/


// =========================================================
// 1. JAVASCRIPT OBJECTS REVISION
// =========================================================

// An object stores data in key-value pairs.

const user = {
    name: "Rudra",
    age: 22,
    city: "Thane",
    role: "Developer"
};

// Access properties using dot notation.
console.log(user.name); // Rudra
console.log(user.age);  // 22

// Access properties using bracket notation.
console.log(user["city"]); // Thane

// Update an existing property.
user.age = 23;
console.log(user.age); // 23

// Add a new property.
user.email = "rudra@example.com";
console.log(user.email); // rudra@example.com

// Delete a property.
delete user.email;
console.log(user.email); // undefined


// =========================================================
// 2. OBJECT DESTRUCTURING
// =========================================================

// Destructuring extracts properties from an object
// and stores their values in variables.

// Without destructuring:
// const name = user.name;
// const age = user.age;

// With destructuring:
const { name, age } = user;

console.log(name); // Rudra
console.log(age);  // 23

// Important:
// The variable names normally match the object property names.


// =========================================================
// 3. NESTED OBJECT DESTRUCTURING
// =========================================================

// When a property contains another object,
// use nested destructuring to access its properties.

const employee = {
    name: "Amit",
    department: {
        name: "Engineering",
        location: "Mumbai"
    }
};

const {
    department: { location }
} = employee;

console.log(location); // Mumbai

// Notice:
// The variable department is not created by this statement.
// Only location is extracted as a variable.


// =========================================================
// 4. RENAMING VARIABLES DURING DESTRUCTURING
// =========================================================

// Use propertyName: newVariableName to rename a variable.

const student = {
    name: "Rahul",
    marks: 85
};

const { name: fullName, marks: score } = student;

console.log(fullName); // Rahul
console.log(score);    // 85

// console.log(name); // May refer to another existing variable
// It does not refer to student.name unless name is declared.

// Important:
// name: fullName means:
// Read the name property and store its value in fullName.


// =========================================================
// 5. DEFAULT VALUES IN DESTRUCTURING
// =========================================================

// A default value is used when a property is missing
// or its value is undefined.

const product1 = {
    name: "Laptop"
};

const { name: productName, price = 50000 } = product1;

console.log(productName); // Laptop
console.log(price);       // 50000

// Default value also applies when the property is undefined.

const product2 = {
    name: "Phone",
    price: undefined
};

const { price: phonePrice = 20000 } = product2;

console.log(phonePrice); // 20000

// Default value does NOT apply when the value is null.

const product3 = {
    price: null
};

const { price: nullPrice = 50000 } = product3;

console.log(nullPrice); // null

// Remember:
// Missing property  -> default value
// undefined         -> default value
// null              -> null remains


// =========================================================
// 6. SPREAD SYNTAX (...)
// =========================================================

// Spread syntax expands enumerable properties of an object.
// It is commonly used to create a shallow copy or merge objects.

const originalUser = {
    name: "Rudra",
    age: 22
};

// Create a shallow copy.
const copiedUser = { ...originalUser };

console.log(copiedUser);
// { name: 'Rudra', age: 22 }

// Update a property without changing the original object.
const updatedUser1 = {
    ...originalUser,
    age: 23
};

console.log(updatedUser1);
// { name: 'Rudra', age: 23 }

console.log(originalUser.age); // 22

// When duplicate keys exist, the later value wins.
const mergedProduct = {
    name: "Laptop",
    price: 50000,
    price: 45000
};

console.log(mergedProduct.price); // 45000

// More commonly, duplicate values come from merging objects.
const defaults = {
    theme: "light",
    language: "English"
};

const preferences = {
    theme: "dark"
};

const settings = {
    ...defaults,
    ...preferences
};

console.log(settings);
// { theme: 'dark', language: 'English' }


// =========================================================
// 7. REST SYNTAX (...)
// =========================================================

// Rest syntax collects remaining properties into a new object.
// It is commonly used with destructuring.

const developer = {
    name: "Amit",
    role: "Developer",
    salary: 40000,
    city: "Mumbai"
};

const { name: developerName, ...details } = developer;

console.log(developerName); // Amit

console.log(details);
// {
//   role: 'Developer',
//   salary: 40000,
//   city: 'Mumbai'
// }

// Remember:
// Spread expands properties.
// Rest collects remaining properties.

// The same ... syntax has different roles depending on context.


// =========================================================
// 8. OPTIONAL CHAINING (?.)
// =========================================================

// Optional chaining safely accesses a property.
// If the value before ?. is null or undefined,
// the expression short-circuits and returns undefined.

const customer = {
    name: "Rudra",
    address: null
};

console.log(customer.address?.city); // undefined
console.log(customer.contact?.phone); // undefined
console.log(customer.name); // Rudra

// Without optional chaining, this can throw an error:
// console.log(customer.address.city);

// Optional chaining is useful when data may be missing,
// especially in API responses.

// Example:
const apiResponse = {
    user: {
        profile: {
            username: "rudra_jha"
        }
    }
};

console.log(apiResponse.user?.profile?.username);
// rudra_jha

console.log(apiResponse.user?.contact?.phone);
// undefined


// =========================================================
// 9. SHALLOW COPY AND NESTED OBJECT UPDATES
// =========================================================

// Spread syntax makes a SHALLOW copy.
// Nested objects are still shared unless copied separately.

const original = {
    name: "Rudra",
    address: {
        city: "Mumbai",
        state: "Maharashtra"
    }
};

// This copies only the outer object.
const shallowCopy = { ...original };

console.log(shallowCopy !== original); // true
console.log(shallowCopy.address === original.address); // true

// Because address is shared, changing its city through
// shallowCopy also affects original.
shallowCopy.address.city = "Pune";

console.log(original.address.city); // Pune

// Better approach: copy the nested object as well.
const original2 = {
    name: "Rudra",
    address: {
        city: "Mumbai",
        state: "Maharashtra"
    }
};

const updatedUser2 = {
    ...original2,
    address: {
        ...original2.address,
        city: "Thane"
    }
};

console.log(updatedUser2.address.city); // Thane
console.log(original2.address.city);    // Mumbai

// This pattern is common when updating state in React.


// =========================================================
// 10. COMPLETE PRACTICAL EXAMPLE
// =========================================================

const userProfile = {
    name: "Rudra",
    age: 22,
    address: {
        city: "Mumbai"
    },
    role: "Developer"
};

// Step 1: Extract name and age.
const { name: profileName, age: profileAge } = userProfile;

console.log(profileName); // Rudra
console.log(profileAge);  // 22

// Step 2: Extract nested city and collect remaining properties.
const {
    address: { city = "Thane" },
    ...otherDetails
} = userProfile;

console.log(city); // Mumbai

console.log(otherDetails);
// { name: 'Rudra', age: 22, role: 'Developer' }

// Step 3: Create a new object with an updated city.
const updatedProfile = {
    ...userProfile,
    address: {
        ...userProfile.address,
        city: "Thane"
    }
};

console.log(updatedProfile.address.city); // Thane
console.log(userProfile.address.city);    // Mumbai

// Step 4: Safely access a property that may not exist.
console.log(userProfile.phone?.number); // undefined


// =========================================================
// 11. COMMON MISTAKES
// =========================================================

// MISTAKE 1: Destructuring a nested property incorrectly.

// Incorrect:
// const { city } = userProfile;
// city is undefined because city is inside address.

// Correct:
const { address: { city: extractedCity } } = userProfile;
console.log(extractedCity); // Mumbai


// MISTAKE 2: Expecting the default value to replace null.

const example1 = { price: null };
const { price: examplePrice = 100 } = example1;

console.log(examplePrice); // null, not 100


// MISTAKE 3: Forgetting that renaming creates a new variable.

// Correct:
const { name: renamedName } = userProfile;
console.log(renamedName); // Rudra

// The variable renamedName is created, not a new variable
// named name by this destructuring statement.


// MISTAKE 4: Using spread without copying nested objects.

// A shallow copy does not independently copy nested objects.
const copy1 = { ...userProfile };
console.log(copy1.address === userProfile.address); // true

// Copy nested objects when you need independent nested updates.
const copy2 = {
    ...userProfile,
    address: {
        ...userProfile.address
    }
};

console.log(copy2.address === userProfile.address); // false


// MISTAKE 5: Confusing spread and rest.

// Spread example:
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4];

console.log(moreNumbers); // [1, 2, 3, 4]

// Rest example:
function sum(...values) {
    return values.reduce((total, value) => total + value, 0);
}

console.log(sum(10, 20, 30)); // 60


// =========================================================
// 12. INTERVIEW QUESTIONS — QUICK REVISION
// =========================================================

// Q1. What is destructuring?
// Answer: A concise way to extract values from objects or arrays.

// Q2. What is nested destructuring?
// Answer: Extracting a property from a nested object or array.

// Q3. How do you rename a destructured variable?
// Answer: const { name: fullName } = user;

// Q4. When does a destructuring default value apply?
// Answer: When the property is missing or its value is undefined.

// Q5. Does a default value apply to null?
// Answer: No. Null remains null.

// Q6. What is spread syntax?
// Answer: It expands enumerable properties of an object
// or elements of an iterable, depending on the context.

// Q7. What is rest syntax?
// Answer: It collects remaining properties or arguments.

// Q8. What is optional chaining?
// Answer: It safely accesses properties when an intermediate
// value may be null or undefined.

// Q9. Does object spread make a deep copy?
// Answer: No. It makes a shallow copy.

// Q10. What happens when the same property is supplied twice
// in an object literal or object spread?
// Answer: The later value overwrites the earlier value.


// =========================================================
// END OF CHAPTER 22
// OBJECTS AND DESTRUCTURING
// =========================================================
