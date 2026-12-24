// Your task: Create a product object and manipulate its properties.
// 1. Create an object named product with these properties:
//    - name: "Laptop"
//    - price: 50000
//    - brand: "Dell"
//    - inStock: true
// 2. Print the product name and price using dot notation.
// 3. Print the brand using bracket notation.
// 4. Add a category property with the value "Electronics".
// 5. Update the price to 48000.
// 6. Delete the inStock property.
// 7. Add a nested specifications object with ram: "16GB" and storage: "512GB SSD".
// 8. Print the RAM value from the nested object.
// 9. Print all property names using Object.keys().
// 10. Print all property values using Object.values().


//Q1
const product = {
    name: "Laptop",
    price: 50000,
    brand: "Dell",
    inStock: true,
}


//Q2.
console.log(product.name,product.price);

//Q3
console.log(product["brand"]);

//Q4.
product.category = "Electronices";
console.log(product);

//Q5.
product.price=48000;
console.log(product);

//Q6.
delete product.inStock;
console.log(product);

//Q7.
product.specifications = { ram: "16GB", storage: "512GB SSD",};
console.log(product);

//Q8.
console.log("The ram is:"+product.specifications.ram);

//Q9.
console.log(Object.keys(product));

//Q10.
console.log(Object.values(product));
