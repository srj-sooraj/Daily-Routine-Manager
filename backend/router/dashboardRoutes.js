import express from "express";
import authMiddleware from "../Middlewares/authMiddleware.js";
import { getDashboardData } from "../Handler/dashboardHandler.js";

const router = express.Router();

router.get("/", authMiddleware, getDashboardData);

export default router;
