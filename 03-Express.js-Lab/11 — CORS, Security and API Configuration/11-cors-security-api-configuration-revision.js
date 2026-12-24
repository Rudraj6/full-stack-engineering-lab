
/*
========================================================
EXPRESS.JS LAB — MODULE 11
CORS, SECURITY AND API CONFIGURATION
========================================================

TOPICS:
1. CORS fundamentals
2. CORS configuration
3. Helmet security headers
4. Environment variables using dotenv
5. API configuration and security practices

REQUIRED PACKAGES:
npm install express cors helmet dotenv
*/

// ======================================================
// 1. IMPORT PACKAGES
// ======================================================

import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();


// ======================================================
// 2. ENVIRONMENT VARIABLES
// ======================================================

const PORT = process.env.PORT || 3000;

const APP_NAME = process.env.APP_NAME || "ExpressApp";

const NODE_ENV = process.env.NODE_ENV || "development";

// .env example:
//
// PORT=5000
// APP_NAME=ExpressSecurityLab
// NODE_ENV=development
//
// Access variables using process.env


// ======================================================
// 3. HELMET — SECURITY HEADERS
// ======================================================

// Adds security-related HTTP response headers.
// It does not replace authentication or authorization.

app.use(helmet());

// Important headers:
//
// X-Content-Type-Options: nosniff
// X-Frame-Options: SAMEORIGIN
// Strict-Transport-Security
// Content-Security-Policy
// Referrer-Policy


// ======================================================
// 4. CORS — CROSS-ORIGIN RESOURCE SHARING
// ======================================================

// CORS controls which browser origins are allowed
// to read responses from this API.

const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5173"
];

app.use(cors({
    origin: allowedOrigins
}));

// IMPORTANT:
//
// CORS is NOT authentication.
// CORS does NOT block Postman or cURL.
// It controls browser cross-origin response access.
//
// Authentication = Who are you?
// Authorization = What can you access?
// CORS = Which browser origins can read the response?


// ======================================================
// 5. BODY PARSING MIDDLEWARE
// ======================================================

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// ======================================================
// 6. API ROUTES
// ======================================================

app.get("/api/users", (req, res) => {

    res.status(200).json({
        success: true,
        application: APP_NAME,
        environment: NODE_ENV,
        users: ["Raj", "Amit", "Rudra"]
    });

});


// Health-check route

app.get("/health", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Server is healthy"
    });

});


// ======================================================
// 7. ERROR HANDLING
// ======================================================

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});


// ======================================================
// 8. START SERVER
// ======================================================

app.listen(PORT, () => {

    console.log(
        `${APP_NAME} running on port ${PORT}`
    );

    console.log(`Environment: ${NODE_ENV}`);

});


// ======================================================
// 9. SECURITY CHECKLIST
// ======================================================
//
// 1. Never hardcode sensitive credentials.
// 2. Store secrets in environment variables.
// 3. Add .env to .gitignore.
// 4. Restrict CORS to trusted frontend origins.
// 5. Use Helmet for security headers.
// 6. Validate incoming request data.
// 7. Implement authentication and authorization.
// 8. Use HTTPS in production.
// 9. Avoid exposing sensitive error details.
// 10. Keep dependencies updated.
//
// .gitignore:
//
// .env
// node_modules/
//
// ======================================================
// END OF MODULE 11
// ======================================================
