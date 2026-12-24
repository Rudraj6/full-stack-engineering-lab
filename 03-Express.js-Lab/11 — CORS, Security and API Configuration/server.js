import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME;

app.use(helmet());

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5173"
    ]
}));

app.use(express.json());

app.get("/api/users", (req, res) => {
    res.json({
        success: true,
        application: APP_NAME,
        environment: process.env.NODE_ENV,
        users: ["Raj", "Amit", "Rudra"],
       
    });
});

app.listen(PORT, () => {
    console.log(`${APP_NAME} running on port ${PORT}`);
});