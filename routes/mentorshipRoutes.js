// routes/mentorshipRoutes.js
// Mentorship program: mentor applications, the owners' hiring queue, the mentor directory,
// students' enrolments and mentors' teaching panel.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import * as m from "../services/mentorship.js";
import * as st from "../services/mentorshipStudents.js";
import { MENTOR_STANDARDS } from "../services/traderStats.js";
import { EXCHANGES } from "../services/exchangeRecords.js";
import { canStoreSecrets } from "../utils/secretBox.js";
import { checkExchangeAccess } from "../utils/exchangeRelay.js";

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
router.put("/profile", handle((req) => m.updateMentorProfile(req.user, req.body)));
router.post("/rules/accept", handle((req) => m.acceptMentorRules(req.user, req.body)));

// Real-money record: a read-only Binance or Bybit API key.
router.get("/record/exchanges", handle(async () => ({ exchanges: Object.values(EXCHANGES), storesKeys: canStoreSecrets() })));
router.post("/record/connect", handle((req) => m.connectRecord(req.user, req.body)));
router.post("/record/recheck", handle((req) => m.recheckRecord({ actor: req.user._id, userId: req.user._id })));
router.post("/record/disconnect", handle((req) => m.disconnectRecord(req.user)));

// ---------- Students ----------
router.get("/student", handle((req) => st.studentHome(req.user)));
router.post("/student/enrolments", handle((req) => st.requestMentor(req.user, req.body)));
router.post("/student/enrolments/:id/agree", handle((req) => st.agreePlan(req.user, req.params.id)));
router.post("/student/enrolments/:id/changes", handle((req) => st.requestChanges(req.user, req.params.id, req.body)));
router.post("/student/enrolments/:id/invoice", handle((req) => st.payInvoice(req.user, req.params.id, req.body)));
router.post("/student/enrolments/:id/cancel", handle((req) => st.cancelRequest(req.user, req.params.id)));

// ---------- Mentors' teaching panel ----------
router.get("/teaching", handle((req) => st.teachingHome(req.user)));
router.put("/teaching/settings", handle((req) => st.mentorSettings(req.user, req.body)));
router.get("/teaching/enrolments/:id", handle((req) => st.teachingEnrolment(req.user, req.params.id)));
router.post("/teaching/enrolments/:id/accept", handle((req) => st.acceptStudent(req.user, req.params.id)));
router.post("/teaching/enrolments/:id/decline", handle((req) => st.declineStudent(req.user, req.params.id, req.body)));
router.post("/teaching/enrolments/:id/plan", handle((req) => st.proposePlan(req.user, req.params.id, req.body)));

// ---------- Owners' hiring queue ----------
const admin = express.Router();
admin.use(adminOnly);
admin.get("/applications", handle(async (req) => ({ applications: await m.listApplications({ status: req.query.status }) })));
admin.get("/applications/:id", handle((req) => m.getApplication(req.params.id)));
admin.post("/applications/:id/interview", handle((req) => m.markInterview(req.user, req.params.id, req.body)));
admin.post("/applications/:id/identity", handle((req) => m.verifyIdentity(req.user, req.params.id, req.body)));
admin.post("/applications/:id/recheck", handle((req) => m.recheckRecord({ actor: req.user._id, applicationId: req.params.id, isAdmin: true })));
admin.post("/applications/:id/appoint", handle((req) => m.appoint(req.user, req.params.id, req.body)));
admin.post("/applications/:id/review", handle((req) => m.reviewRecord(req.user, req.params.id, req.body)));
admin.post("/applications/:id/review/remove", handle((req) => m.removeReview(req.user, req.params.id, req.body)));
admin.post("/staff/find", handle((req) => m.findAccount(req.user, req.body)));
admin.post("/staff", handle((req) => m.addExistingStaff(req.user, req.body)));
admin.post("/applications/:id/reject", handle((req) => m.reject(req.user, req.params.id, req.body)));
admin.post("/mentors/:userId/:action", handle((req) => m.changeMentor(req.user, req.params.userId, req.params.action, req.body)));
admin.get("/enrolments", handle(async (req) => ({ enrolments: await st.adminEnrolments({ status: req.query.status }) })));
admin.post("/enrolments/:id/end", handle((req) => st.adminEndEnrolment(req.user, req.params.id, req.body)));
admin.get("/exchange-check", handle(() => checkExchangeAccess()));
admin.get("/log", handle(async (req) => ({ log: await m.decisionLog({ limit: req.query.limit }) })));
router.use("/admin", admin);

export default router;
