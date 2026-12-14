// routes/overviewRoutes.js
// GET /api/overview: practice trading stats and account value (total paid for learning).
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { overview } from "../services/overview.js";

const router = express.Router();
router.get("/", protect, async (req, res) => {
  try {
    res.json(await overview(req.user));
  } catch (err) {
    console.error("Overview error:", err);
    res.status(500).json({ message: "Your overview couldn't be loaded. Please try again." });
  }
});

export default router;
