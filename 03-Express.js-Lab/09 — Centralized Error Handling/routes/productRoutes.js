import express from "express";

import { getProduct, createProduct, deleteProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProduct);

router.get("/create", createProduct);


router.get("/delete", deleteProduct);



export default router;