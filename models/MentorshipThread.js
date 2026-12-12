// models/MentorshipThread.js
// One chat between a mentor and a student, for one general mentorship (enrolment) or one HPDM
// program. Remembers when each side last read it, for unread counts.
import mongoose from "mongoose";

const threadSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ["enrolment", "hpdm"], required: true },
    ref: { type: mongoose.Schema.Types.ObjectId, required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mentor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    lastMessageAt: { type: Date },
    lastMessage: { type: String, maxlength: 140 },
    readStudent: { type: Date },
    readMentor: { type: Date },
  },
  { timestamps: true }
);
threadSchema.index({ kind: 1, ref: 1 }, { unique: true });

export default mongoose.models.MentorshipThread || mongoose.model("MentorshipThread", threadSchema);
