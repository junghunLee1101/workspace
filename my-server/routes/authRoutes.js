import express from "express";
import { handleLogin } from "../controllers/authController.js";

const router = express.Router();

// POST /api/auth/login
router.post("/login", handleLogin);

export default router;
