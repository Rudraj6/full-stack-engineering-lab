
/*
==================================================
EXPRESS.JS MODULE 10
AUTHENTICATION AND AUTHORIZATION BASICS
==================================================

CONCEPTS:
1. Authentication = Who are you?
2. Authorization = What are you allowed to access?
3. bcrypt = Password hashing and comparison.
4. JWT = Token-based authentication.
5. Middleware = Protecting routes.
*/

// ================================================
// 1. PASSWORD HASHING — bcryptjs
// ================================================

import bcrypt from "bcryptjs";

const password = "User@123";

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Compare entered password with stored hash
const isPasswordCorrect = await bcrypt.compare(
  password,
  hashedPassword
);

console.log(isPasswordCorrect); // true

// IMPORTANT:
// bcrypt.compare(plainPassword, hashedPassword)
// Hashing is one-way; passwords are not decrypted.


// ================================================
// 2. JWT FUNDAMENTALS — jsonwebtoken
// ================================================

import jwt from "jsonwebtoken";

const secretKey = "my_local_secret_key";

const user = {
  userId: 101,
  role: "user"
};

// Generate token
const token = jwt.sign(
  {
    userId: user.userId,
    role: user.role
  },
  secretKey,
  { expiresIn: "15m" }
);

// Decode token — reads payload, does NOT verify it
const decoded = jwt.decode(token);

// Verify token — checks signature and expiry
const verified = jwt.verify(token, secretKey);

console.log(decoded);
console.log(verified);

// JWT structure:
// HEADER.PAYLOAD.SIGNATURE
//
// Payload is encoded, NOT encrypted.
// Never store passwords or sensitive secrets in JWT.


// ================================================
// 3. AUTHENTICATION MIDDLEWARE
// ================================================

const authenticateUser = (req, res, next) => {

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token missing"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedData = jwt.verify(token, secretKey);

    req.user = decodedData;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};


// ================================================
// 4. AUTHORIZATION MIDDLEWARE
// ================================================

const authorizeAdmin = (req, res, next) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied. Admin only"
    });
  }

  next();
};


// ================================================
// 5. PROTECTED ROUTE EXAMPLES
// ================================================

// Any authenticated user
app.get(
  "/profile",
  authenticateUser,
  (req, res) => {

    res.json({
      message: "Profile Accessed Successfully",
      user: req.user
    });

  }
);


// Only admin users
app.get(
  "/admin",
  authenticateUser,
  authorizeAdmin,
  (req, res) => {

    res.json({
      message: "Welcome Admin!"
    });

  }
);


// ================================================
// 6. IMPORTANT HTTP STATUS CODES
// ================================================

// 200 = Successful request
// 401 = Unauthorized / missing or invalid authentication
// 403 = Forbidden / insufficient permissions
// 404 = Resource not found
// 500 = Internal Server Error


// ================================================
// 7. ACCESS TOKEN VS REFRESH TOKEN
// ================================================

// Access Token:
// Short lifetime, used to access protected APIs.

// Refresh Token:
// Longer lifetime, used to obtain a new access token.
//
// Production systems should validate, rotate and
// revoke refresh tokens where appropriate.

