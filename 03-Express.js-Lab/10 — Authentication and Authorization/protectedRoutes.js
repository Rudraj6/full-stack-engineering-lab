import express from "express";
import jwt from "jsonwebtoken";

const app = express(); 
const port = 5000;
const secretKey = "my_local_secret_key";

// 1. Parses incoming requests with JSON payloads
app.use(express.json());

// 2. Parses incoming requests with URL-encoded payloads (like HTML forms)
app.use(express.urlencoded({ extended: true }));


// Demo user (payload)

const users =  [    
    {
        userId: 101,
        email: "user@gmai.com",
        password: "User@123",
        role: "user",
     },
      
    {
    userId: 103,
    email: "admin@gmail.com",
    password: "User@1253",
    role: "admin"
    }
];


app.post("/login", (req, res) => {

    const { email, password } = req.body ?? {};

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    const user = users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
        && user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        {
            userId: user.userId,
            role: user.role
        },
        secretKey,
        { expiresIn: "15m" }
    );

    res.json({
        message: "Login successful",
        token
    });
});


//4. Authentication Middleware

const authenticationUser = (req, res, next) => {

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



//5.Authorization Middleware 
const authorizeAdmin = (req,res, next) => {
 
    
    if(req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only"
        });
    }

    next();
}

//6.Protected user route
app.get("/profile", authenticationUser, (req,res) => {
    res.json({
        message: "Profile Accessed Successfully",
        user: req.user
    });
});

//7.Admin-only route
app.get("/admin", authenticationUser,authorizeAdmin, (req,res) => {

    res.json({
        message: "Welcome Admin!"
    });

});

//8. Start Server

app.listen(port, ()=> {
    console.log("Server running on port 5000")
})