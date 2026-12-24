import express from "express";

import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

import taskRoutes from "./routes/taskRoutes.js";
import authenticateUser from "./middleware/authMiddleware.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;


// security Middleware
app.use(helmet());

//CORS configuration
app.use(cors({
    origin: [
        "http://local/host:5173",
        "http://127.0.0.1:5500"
    ]
}));

//Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended:true}));

//Health check 

app.get("/health",(req,res)=>{
    res.status(200).json({
        success: true,
        message: `${process.env.APP_NAME} is Running`,
        environment: process.env.NODE_ENV
    });
});


app.use("/api/tasks", authenticateUser, taskRoutes);


app.post("/api/auth/login", (req, res) => {

    const { email, password } = req.body ?? {};

    if (
        email !== "user@gmail.com" ||
        password !== "User@123"
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        {
            userId: 101,
            role: "user"
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    );

    return res.status(200).json({
        success: true,
        message: "Login successful",
        token
    });
});

app.use((req,res, next)=>{
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


app.use(errorMiddleware);

// Start server
app.listen(PORT,()=>{
    console.log(`App is listening on ${PORT}`);
})


