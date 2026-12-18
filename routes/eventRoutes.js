// routes/eventRoutes.js
// Events, the quarterly crypto seminar and weekend classes (the Lecture Theater). Passes are
// bought through the catalogue cart (/api/shop/invoices with "pass:<event>:<tier>" items).
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import * as ev from "../services/events.js";

const router = express.Router();
router.use(protect);

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Events error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

router.get("/", handle((req) => ev.listEvents(req.user, { kind: req.query.kind })));
router.get("/:slug", handle((req) => ev.getEvent(req.user, req.params.slug)));
router.post("/:slug/join", handle((req) => ev.joinClass(req.user, req.params.slug, req.body)));
router.put("/passes/:id/travel", handle((req) => ev.saveTravel(req.user, req.params.id, req.body)));

// Mounted at /api/events/admin (before /api/events, so "admin" isn't read as an event slug).
export const eventAdminRoutes = express.Router();
const admin = eventAdminRoutes;
admin.use(protect, adminOnly);
admin.get("/", handle(() => ev.adminList()));
admin.post("/", handle((req) => ev.adminCreate(req.user, req.body)));
admin.get("/:id", handle((req) => ev.adminGet(req.params.id)));
admin.put("/:id", handle((req) => ev.adminUpdate(req.user, req.params.id, req.body)));
admin.post("/:id/status", handle((req) => ev.adminSetStatus(req.user, req.params.id, req.body?.status)));
admin.get("/:id/attendees", handle((req) => ev.adminAttendees(req.params.id)));
admin.post("/passes/:id/refunded", handle((req) => ev.adminRefundPass(req.user, req.params.id)));
admin.post("/issues/:invoice/resolve", handle((req) => ev.adminResolveIssue(req.user, req.params.invoice, req.body?.item)));

export default router;
