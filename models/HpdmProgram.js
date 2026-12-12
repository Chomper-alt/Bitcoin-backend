// models/HpdmProgram.js
// One High Profile Dedicated Mentorship program: the student's request form, the owners'
// review and offer, the agreed weekly plan, both signatures and the paid months.
// Times in the plan are in the student's time zone.
import mongoose from "mongoose";

const slotSchema = new mongoose.Schema({ day: { type: Number, min: 0, max: 6 }, from: String, to: String }, { _id: false });
const sessionSchema = new mongoose.Schema(
  {
    day: { type: Number, min: 0, max: 6 },
    start: String,
    minutes: Number,
    kind: { type: String, enum: ["class", "live"] },
    topic: { type: String, maxlength: 200 },
  },
  { _id: false }
);
const outlineSchema = new mongoose.Schema(
  { title: { type: String, maxlength: 200 }, detail: { type: String, maxlength: 1000 }, bookId: String },
  { _id: false }
);
const signatureSchema = new mongoose.Schema(
  { name: { type: String, maxlength: 120 }, signedAt: Date, ip: String, version: String },
  { _id: false }
);

// requested: form sent, assessment fee not paid yet
// review: fee paid, the owners are reviewing
// offered: the owners sent an offer; the student accepts it and gives their free times
// planning / proposed: the mentor builds the weekly plan; the student agrees or asks for changes
// signing: both must sign the teach-only agreement
// awaiting-payment / active: monthly invoices
export const OPEN_HPDM = ["requested", "review", "offered", "planning", "proposed", "signing", "awaiting-payment", "active"];

const hpdmSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: {
      type: String,
      enum: [...OPEN_HPDM, "declined", "withdrawn", "cancelled", "ended"],
      default: "requested",
      index: true,
    },
    termsVersion: String,
    form: {
      fullName: { type: String, maxlength: 120 },
      dateOfBirth: Date,
      country: { type: String, maxlength: 80 },
      timezone: { type: String, maxlength: 64 },
      language: { type: String, maxlength: 60 },
      wakeTime: String, // "HH:MM"
      sleepTime: String,
      hoursPerWeek: String,
      experience: String,
      yearsTrading: Number,
      platforms: { type: String, maxlength: 300 },
      markets: [String],
      tradingStyle: String,
      results: { year1: String, year2: String, year3: String },
      capital: String,
      previousLearning: { type: String, maxlength: 1000 },
      goal: { type: String, maxlength: 1000 },
      aim: { type: String, maxlength: 1000 },
      notes: { type: String, maxlength: 1000 },
    },
    assessmentInvoice: { type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" },
    assessmentPaidAt: Date,
    // The owners' review. `privateNotes` is never shown to the student or the mentor.
    review: {
      privateNotes: { type: String, maxlength: 4000 },
      mentor: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
      strategy: { type: String, maxlength: 300 },
      goals: { type: String, maxlength: 2000 }, // learning goals, not income targets
      message: { type: String, maxlength: 2000 }, // shown to the student with the offer
      months: Number,
      monthlyUsd: Number,
      offeredAt: Date,
      offeredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      declineReason: { type: String, maxlength: 1000 },
      declinedAt: Date,
      declinedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    },
    // Refund of the assessment fee when the owners decline. The owners send it from their
    // wallet and record the transaction here.
    refund: {
      due: { type: Boolean, default: false },
      address: { type: String, maxlength: 100 },
      addressAt: Date,
      txid: { type: String, maxlength: 100 },
      refundedAt: Date,
      refundedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    },
    availability: { timezone: { type: String, maxlength: 64 }, slots: [slotSchema] },
    plan: {
      sessions: [sessionSchema],
      outline: [outlineSchema],
      note: { type: String, maxlength: 1000 },
      proposedAt: Date,
      version: { type: Number, default: 0 },
    },
    changeRequest: { note: { type: String, maxlength: 1000 }, at: Date },
    agreedAt: Date,
    contract: {
      version: String,
      student: signatureSchema,
      mentor: signatureSchema,
    },
    invoices: [{ type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" }], // paid monthly invoices
    monthsPaid: { type: Number, default: 0 },
    paidChain: String,
    startsAt: Date,
    endsAt: Date,
    withdrawReason: { type: String, maxlength: 1000 },
    endedReason: { type: String, maxlength: 1000 },
  },
  { timestamps: true }
);

const HpdmProgram = mongoose.models.HpdmProgram || mongoose.model("HpdmProgram", hpdmSchema);
export default HpdmProgram;
