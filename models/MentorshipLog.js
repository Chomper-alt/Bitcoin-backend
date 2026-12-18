// models/MentorshipLog.js
// Append-only record of every mentorship decision: who did what to whom, when and why.
// Nothing in the app edits or deletes these entries.
import mongoose from "mongoose";

const mentorshipLogSchema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  target: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  application: { type: mongoose.Schema.Types.ObjectId, ref: "MentorApplication" },
  enrolment: { type: mongoose.Schema.Types.ObjectId, ref: "MentorshipEnrolment" },
  hpdm: { type: mongoose.Schema.Types.ObjectId, ref: "HpdmProgram" },
  family: { type: mongoose.Schema.Types.ObjectId, ref: "Family" },
  action: {
    type: String,
    enum: [
      "interview", "identity-verified", "appoint", "direct-appoint", "reject", "suspend", "reinstate", "remove",
      "record-connected", "record-rechecked", "record-disconnected", "record-reviewed", "review-removed",
      "rules-accepted", "profile-updated",
      "student-request", "student-accepted", "student-declined", "plan-proposed", "plan-changes",
      "plan-agreed", "enrolment-paid", "enrolment-cancelled", "enrolment-ended",
      "hpdm-request", "hpdm-assessment-paid", "hpdm-offer", "hpdm-declined", "hpdm-refunded", "hpdm-offer-accepted",
      "hpdm-plan-proposed", "hpdm-plan-changes", "hpdm-plan-agreed", "hpdm-signed", "hpdm-month-paid",
      "hpdm-withdrawn", "hpdm-cancelled", "hpdm-ended", "hpdm-notes",
      "chat-opened", "chat-flag-reviewed", "chat-moderator-message",
      "family-started", "family-tier", "family-invite", "family-invite-cancelled", "family-joined", "family-declined",
      "family-left", "family-removed", "family-closed", "family-paid",
    ],
    required: true,
  },
  override: { type: Boolean, default: false },
  reason: { type: String, maxlength: 1000 },
  at: { type: Date, default: Date.now, index: true },
});

export default mongoose.models.MentorshipLog || mongoose.model("MentorshipLog", mentorshipLogSchema);
