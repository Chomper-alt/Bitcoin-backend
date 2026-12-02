// routes/mentorshipRoutes.js
// Mentorship program: mentor applications, the owners' hiring queue and the mentor directory.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import * as m from "../services/mentorship.js";
import { MENTOR_STANDARDS } from "../services/traderStats.js";
import { EXCHANGES } from "../services/exchangeRecords.js";
import { canStoreSecrets } from "../utils/secretBox.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Mentorship error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

// ---------- Applicant ----------
router.get("/me", handle((req) => m.myMentorship(req.user)));
router.get("/standards", handle(async () => ({ standards: MENTOR_STANDARDS })));
router.post("/applications", handle((req) => m.submitApplication(req.user, req.body)));
router.post("/applications/withdraw", handle((req) => m.withdrawApplication(req.user)));
router.get("/mentors", handle(async () => ({ mentors: await m.listMentors() })));

// Real-money record: a read-only Binance or Bybit API key.
router.get("/record/exchanges", handle(async () => ({ exchanges: Object.values(EXCHANGES), storesKeys: canStoreSecrets() })));
router.post("/record/connect", handle((req) => m.connectRecord(req.user, req.body)));
router.post("/record/recheck", handle((req) => m.recheckRecord({ actor: req.user._id, userId: req.user._id })));
router.post("/record/disconnect", handle((req) => m.disconnectRecord(req.user)));

// ---------- Owners' hiring queue ----------
const admin = express.Router();
admin.use(adminOnly);
admin.get("/applications", handle(async (req) => ({ applications: await m.listApplications({ status: req.query.status }) })));
admin.get("/applications/:id", handle((req) => m.getApplication(req.params.id)));
admin.post("/applications/:id/interview", handle((req) => m.markInterview(req.user, req.params.id, req.body)));
admin.post("/applications/:id/identity", handle((req) => m.verifyIdentity(req.user, req.params.id, req.body)));
admin.post("/applications/:id/recheck", handle((req) => m.recheckRecord({ actor: req.user._id, applicationId: req.params.id, isAdmin: true })));
admin.post("/applications/:id/appoint", handle((req) => m.appoint(req.user, req.params.id, req.body)));
admin.post("/applications/:id/reject", handle((req) => m.reject(req.user, req.params.id, req.body)));
admin.post("/mentors/:userId/:action", handle((req) => m.changeMentor(req.user, req.params.userId, req.params.action, req.body)));
admin.get("/log", handle(async (req) => ({ log: await m.decisionLog({ limit: req.query.limit }) })));
router.use("/admin", admin);

export default router;
