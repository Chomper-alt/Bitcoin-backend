import express from "express";
import { createClassSignal, getClassSignals } from "../controllers/classSignalController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, createClassSignal);
router.get("/", protect, adminOnly, getClassSignals);

export default router;
