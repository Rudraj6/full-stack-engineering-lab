
/*
====================================================
MODULE 08 — VALIDATION AND SANITIZATION
Express.js Lab
====================================================

TOPICS:
1. Validation fundamentals
2. Required fields
3. Data type validation
4. String sanitization
5. Numeric validation
6. Array validation
7. Nested object validation
8. Array methods: every() and map()
9. Schema-based validation with Zod
*/

// ==================================================
// 1. VALIDATION VS SANITIZATION
// ==================================================

/*
VALIDATION:
Checks whether incoming data meets requirements.

Example:
- Name must be a string.
- Price must be a positive number.
- Tags must be an array.

SANITIZATION / NORMALIZATION:
Cleans or transforms incoming data.

Example:
- trim()
- toLowerCase()
- toUpperCase()
- replace()
*/

// ==================================================
// 2. REQUIRED FIELD VALIDATION
// ==================================================

/*
if (!name) {
    return res.status(400).json({
        success: false,
        message: "Product name is required"
    });
}

For missing price:

if (price === undefined || price === null) {
    return res.status(400).json({
        success: false,
        message: "Product price is required"
    });
}
*/

// ==================================================
// 3. DATA TYPE VALIDATION
// ==================================================

/*
typeof "Rudra"    // string
typeof 2000       // number
typeof true       // boolean
typeof undefined // undefined
typeof null      // object (JavaScript quirk)

Example:

if (typeof name !== "string") {
    return res.status(400).json({
        success: false,
        message: "Name must be a string"
    });
}

Important:
typeof returns lowercase type names as strings.
*/

// ==================================================
// 4. STRING SANITIZATION
// ==================================================

/*
const name = "   RUDRA LAPTOP   ";

name.trim();
// "RUDRA LAPTOP"

name.toLowerCase();
// "   rudra laptop   "

name.trim().toLowerCase();
// "rudra laptop"

Other useful methods:
toUpperCase()
replace()
*/

// ==================================================
// 5. NUMERIC VALIDATION
// ==================================================

/*
Check whether price exists:

if (price === undefined || price === null) {
    // Missing price
}

Check data type:

if (typeof price !== "number") {
    // Invalid type
}

Check positive finite number:

if (!Number.isFinite(price) || price <= 0) {
    // Invalid price
}

Number.isFinite() rejects:
- Infinity
- -Infinity
- NaN
*/

// ==================================================
// 6. ARRAY VALIDATION
// ==================================================

/*
const tags = ["Mobile", "Electronics"];

Check whether value is an array:

if (!Array.isArray(tags)) {
    // Invalid array
}

Check every element:

if (!tags.every(tag => typeof tag === "string")) {
    // Invalid element
}

Normalize array:

const cleanedTags = tags.map(
    tag => tag.trim().toLowerCase()
);

every():
Checks whether all elements satisfy a condition.

map():
Creates a new array by transforming elements.
*/

// ==================================================
// 7. NESTED OBJECT VALIDATION
// ==================================================

/*
const category = {
    name: "Electronics",
    id: 10
};

Check object:

if (
    !category ||
    typeof category !== "object" ||
    Array.isArray(category)
) {
    // Invalid category
}

Check category name:

if (
    typeof category.name !== "string" ||
    !category.name.trim()
) {
    // Invalid category name
}

Check category ID:

if (
    typeof category.id !== "number" ||
    !Number.isFinite(category.id)
) {
    // Invalid category ID
}

Normalize category:

const cleanedCategory = {
    ...category,
    name: category.name.trim()
};
*/

// ==================================================
// 8. COMPLETE EXPRESS CONTROLLER
// ==================================================

export const getProducts = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        data: [
            { id: 1, name: "keyboard", price: 1200 },
            { id: 2, name: "mouse", price: 500 }
        ]
    });
};

export const createProducts = (req, res) => {

    // 1. Validate product name type
    if (typeof req.body.name !== "string") {
        return res.status(400).json({
            success: false,
            message: "Name must be a string"
        });
    }

    // 2. Sanitize product name
    const name = req.body.name
        .trim()
        .toLowerCase();

    // 3. Validate product name
    if (!name) {
        return res.status(400).json({
            success: false,
            message: "Product name is required"
        });
    }

    // 4. Read price
    const price = req.body.price;

    // 5. Validate missing price
    if (price === undefined || price === null) {
        return res.status(400).json({
            success: false,
            message: "Product price is required"
        });
    }

    // 6. Validate price type and value
    if (
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Price must be a positive finite number"
        });
    }

    // 7. Validate category object
    const category = req.body.category;

    if (
        !category ||
        typeof category !== "object" ||
        Array.isArray(category)
    ) {
        return res.status(400).json({
            success: false,
            message: "Category must be a valid object"
        });
    }

    // 8. Validate category name
    if (
        typeof category.name !== "string" ||
        !category.name.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Category name is required"
        });
    }

    // 9. Validate category ID
    if (
        typeof category.id !== "number" ||
        !Number.isFinite(category.id)
    ) {
        return res.status(400).json({
            success: false,
            message: "Category ID must be a finite number"
        });
    }

    // 10. Normalize category
    const cleanedCategory = {
        ...category,
        name: category.name.trim()
    };

    // 11. Validate tags array
    const tags = req.body.tags;

    if (!Array.isArray(tags)) {
        return res.status(400).json({
            success: false,
            message: "Tags must be an array"
        });
    }

    // 12. Validate every tag
    if (
        !tags.every(
            tag => typeof tag === "string" && tag.trim()
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Every tag must be a non-empty string"
        });
    }

    // 13. Normalize tags
    const cleanedTags = tags.map(
        tag => tag.trim().toLowerCase()
    );

    // 14. Success response
    return res.status(201).json({
        success: true,
        message: "Product input is valid",
        data: {
            name,
            price,
            tags: cleanedTags,
            category: cleanedCategory
        }
    });
};

// ==================================================
// 9. ZOD — SCHEMA-BASED VALIDATION
// ==================================================

/*
Installation:

npm install zod

Example in a separate file or controller:

import { z } from "zod";

const productSchema = z.object({
    name: z.string().trim().toLowerCase().min(1),

    price: z.number().finite().positive(),

    tags: z.array(
        z.string().trim().toLowerCase().min(1)
    ),

    category: z.object({
        name: z.string().trim().min(1),
        id: z.number().finite()
    })
});

Validation:

const result = productSchema.safeParse(req.body);

if (!result.success) {
    return res.status(400).json({
        success: false,
        errors: result.error.issues
    });
}

const productData = result.data;

Important:
safeParse() does not throw for ordinary
validation failures.

result.success:
Indicates whether validation passed.

result.data:
Contains validated and transformed data.
*/

// ==================================================
// 10. IMPORTANT CONCEPTS TO REMEMBER
// ==================================================

/*
1. Validate data before using it.
2. Check type before calling string methods.
3. Use trim() to remove surrounding spaces.
4. Use Number.isFinite() for finite numbers.
5. Use Array.isArray() to check arrays.
6. Use every() to validate all array elements.
7. Use map() to transform array elements.
8. Validate nested object properties individually.
9. Use return when sending an error response.
10. Use schema-validation libraries as APIs grow.

IMPORTANT:
This exercise returns validated data.
It does NOT save products to MongoDB.
Database persistence will be covered later.
*/
