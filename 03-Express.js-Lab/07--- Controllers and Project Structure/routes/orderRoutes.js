import express from "express";

import {getOrders, getOrdersById, createOrder} from "../controllers/orderController.js";

const router = express.Router();

router.get('/', getOrders);

router.get("/create", createOrder);

router.get("/:id", getOrdersById);






export default router;

