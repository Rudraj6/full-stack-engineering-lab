import express from "express";


import { getUser, createUser } from "../controllers/userController.js";
import authMiddleware from "../middleware/authmiddleware.js";



const router = express.Router();

router.get("/", authMiddleware, getUser  );
router.get("/create", createUser);


export default router;