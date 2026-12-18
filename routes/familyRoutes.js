// routes/familyRoutes.js
// Family access: the host's family, invites (by username or single-use link), the invite screen,
// and the monthly family plan. Every route needs a logged-in member.
import express from "express";
import rateLimit from "express-rate-limit";
import { protect } from "../middleware/authMiddleware.js";
import * as fam from "../services/family.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Family error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

router.get("/", handle((req) => fam.familyHome(req.user)));
router.post("/", handle((req) => fam.startFamily(req.user, req.body)));
router.put("/tier", handle((req) => fam.setTier(req.user, req.body)));
router.post("/invoice", handle((req) => fam.payFamily(req.user, req.body)));
router.post("/close", handle((req) => fam.closeFamily(req.user, req.body)));
router.post("/leave", handle((req) => fam.leaveFamily(req.user)));
// Username search shows only usernames and pictures; limited so it can't be used to list members.
const searchLimit = rateLimit({ windowMs: 60_000, max: 30, standardHeaders: true, legacyHeaders: false, message: { message: "Too many searches. Wait a minute and try again." } });
router.get("/search", searchLimit, handle((req) => fam.searchPeople(req.user, req.query.q)));
router.post("/invites", handle((req) => fam.inviteByUsername(req.user, req.body)));
router.post("/invites/link", handle((req) => fam.createLink(req.user)));
router.post("/invites/:id/cancel", handle((req) => fam.cancelInvite(req.user, req.params.id)));
router.post("/invites/:id/accept", handle((req) => fam.acceptInvite(req.user, req.params.id, req.body)));
router.post("/invites/:id/decline", handle((req) => fam.declineInvite(req.user, req.params.id)));
router.get("/link/:token", handle((req) => fam.linkPreview(req.user, req.params.token)));
router.post("/link/:token/accept", handle((req) => fam.acceptLink(req.user, req.params.token, req.body)));
router.post("/link/:token/decline", handle((req) => fam.declineLink(req.user, req.params.token)));
router.delete("/members/:id", handle((req) => fam.removeMember(req.user, req.params.id)));

export default router;
