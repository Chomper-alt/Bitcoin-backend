// models/MentorshipEnrolment.js
// One student working with one mentor: the request, the agreed weekly study plan, and the
// paid period. Times in the plan are in the student's time zone.
import mongoose from "mongoose";

const slotSchema = new mongoose.Schema(
  { day: { type: Number, min: 0, max: 6 }, from: String, to: String }, // "HH:MM"
  { _id: false }
);
const sessionSchema = new mongoose.Schema(
  {
    day: { type: Number, min: 0, max: 6 },
    start: String, // "HH:MM"
    minutes: Number,
    kind: { type: String, enum: ["class", "live"] }, // trade class or live session
    topic: { type: String, maxlength: 200 },
  },
  { _id: false }
);
const outlineSchema = new mongoose.Schema(
  { title: { type: String, maxlength: 200 }, detail: { type: String, maxlength: 1000 }, bookId: String },
  { _id: false }
);

export const OPEN_ENROLMENT = ["requested", "planning", "proposed", "awaiting-payment", "active"];

const enrolmentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mentor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    // Set when the student hosts a family: the family shares this mentor place.
    family: { type: mongoose.Schema.Types.ObjectId, ref: "Family", index: true },
    status: {
      type: String,
      enum: [...OPEN_ENROLMENT, "declined", "cancelled", "ended"],
      default: "requested",
      index: true,
    },
    planId: { type: String, required: true }, // MENTORSHIP_PLANS id
    availability: {
      timezone: { type: String, maxlength: 64 },
      slots: [slotSchema],
    },
    studentNote: { type: String, maxlength: 1000 },
    rulesVersion: String,
    plan: {
      sessions: [sessionSchema],
      outline: [outlineSchema],
      note: { type: String, maxlength: 1000 },
      proposedAt: Date,
      version: { type: Number, default: 0 },
    },
    changeRequest: { note: { type: String, maxlength: 1000 }, at: Date },
    agreedAt: Date,
    declineReason: { type: String, maxlength: 1000 },
    endedReason: { type: String, maxlength: 1000 },
    invoices: [{ type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" }],
    paidChain: String,
    startsAt: Date,
    endsAt: Date,
  },
  { timestamps: true }
);

export default mongoose.models.MentorshipEnrolment || mongoose.model("MentorshipEnrolment", enrolmentSchema);
