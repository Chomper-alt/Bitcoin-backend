import express from "express";
import {
  register,
  login,
  logout,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";
import { getMe } from "../controllers/UserController.js";   // ✅ IMPORT REAL getMe
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// ✅ USE REAL getMe CONTROLLER
router.get("/me", protect, getMe);

export default router;

