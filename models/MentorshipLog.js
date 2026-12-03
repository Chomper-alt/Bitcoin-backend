// models/MentorshipLog.js
// Append-only record of every mentorship decision: who did what to whom, when and why.
// Nothing in the app edits or deletes these entries.
import mongoose from "mongoose";

const mentorshipLogSchema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  target: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  application: { type: mongoose.Schema.Types.ObjectId, ref: "MentorApplication" },
  enrolment: { type: mongoose.Schema.Types.ObjectId, ref: "MentorshipEnrolment" },
  action: {
    type: String,
    enum: [
      "interview", "identity-verified", "appoint", "direct-appoint", "reject", "suspend", "reinstate", "remove",
      "record-connected", "record-rechecked", "record-disconnected", "record-reviewed", "review-removed",
      "rules-accepted", "profile-updated",
      "student-request", "student-accepted", "student-declined", "plan-proposed", "plan-changes",
      "plan-agreed", "enrolment-paid", "enrolment-cancelled", "enrolment-ended",
    ],
    required: true,
  },
  override: { type: Boolean, default: false },
  reason: { type: String, maxlength: 1000 },
  at: { type: Date, default: Date.now, index: true },
});

export default mongoose.models.MentorshipLog || mongoose.model("MentorshipLog", mentorshipLogSchema);
