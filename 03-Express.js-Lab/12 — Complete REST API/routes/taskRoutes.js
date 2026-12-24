import express from "express";
import { Router } from "express";
import { createTask, deleteTask, getTask, getTaskById, updateTask } from "../controllers/taskController.js";
import validateTask from "../middleware/validateTask.js";


const router = express.Router();

router.post("/", validateTask,createTask );
router.get("/", getTask)
router.get("/:id",getTaskById);
router.put("/:id", validateTask,updateTask)
router.delete("/:id", deleteTask);

export default router;