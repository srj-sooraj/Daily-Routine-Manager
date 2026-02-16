import express from "express";
import authMiddleware from "../Middlewares/authMiddleware.js";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  updateProgress
} from "../Handler/taskHandler.js";

const router = express.Router();

router.post("/", authMiddleware, createTask);
router.get("/", authMiddleware, getTasks);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);
router.put("/progress/:id", authMiddleware, updateProgress);

export default router;
