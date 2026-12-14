// routes/vipRoutes.js
// VIP: trader prestige from learning progress (services/prestige.js). It gives a profile
// badge and app themes only: no financial benefit, and it unlocks nothing else.
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { currentTheme, prestige, setTheme } from "../services/prestige.js";

const router = express.Router();
router.use(protect);

const send = (res, err) => {
  if (err.status) return res.status(err.status).json({ message: err.message });
  console.error("VIP error:", err);
  res.status(500).json({ message: "Your VIP status couldn't be loaded. Please try again." });
};

// GET /api/vip: level, XP, breakdown, levels and themes, and recent achievements
router.get("/", async (req, res) => {
  try {
    const p = await prestige(req.user._id, { activity: true });
    res.json({ ...p, theme: await currentTheme(req.user, p.level) });
  } catch (err) {
    send(res, err);
  }
});

// PUT /api/vip/theme { theme }: choose an unlocked app theme
router.put("/theme", async (req, res) => {
  try {
    res.json(await setTheme(req.user, req.body?.theme));
  } catch (err) {
    send(res, err);
  }
});

export default router;
