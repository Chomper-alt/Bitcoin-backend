// models/MentorApplication.js
// A career-style application to become a mentor. Owners review and interview; an admin
// appoints or rejects. The trading record is measured from a read-only exchange connection.
// Staff the owners hired outside the site (existing employees, in-person interviews, seminars)
// get a "direct" application, created when an owner adds them, so they skip the online steps.
import mongoose from "mongoose";

export const HIRE_METHODS = {
  employee: "Existing employee",
  "in-person": "In-person interview",
  seminar: "Met at a seminar or event",
  referral: "Referral",
  other: "Other",
};

const checkSchema = new mongoose.Schema(
  { id: String, label: String, required: String, actual: String, passed: Boolean },
  { _id: false }
);

const mentorApplicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    kind: { type: String, enum: ["online", "direct"], default: "online" },
    // How the owners hired someone outside the site (direct appointments only).
    hire: {
      method: { type: String, enum: Object.keys(HIRE_METHODS) },
      since: { type: Date },
      note: { type: String, maxlength: 500 },
    },
    status: {
      type: String,
      enum: ["submitted", "interview", "appointed", "rejected", "withdrawn"],
      default: "submitted",
      index: true,
    },
    form: {
      experienceYears: { type: Number, min: 0, max: 60 },
      markets: [{ type: String }],
      tradingStyle: { type: String, maxlength: 1500 },
      teachingExperience: { type: String, maxlength: 1500 },
      statement: { type: String, maxlength: 3000 },
      availability: { type: String, maxlength: 500 },
      acceptedRules: { type: Boolean, default: false },
      rulesVersion: { type: String },
    },
    // Real-money record from a connected exchange (read-only). Empty until connected.
    record: {
      source: { type: String }, // "binance" | "bybit"
      connectedAt: { type: Date },
      disconnectedAt: { type: Date },
      checkedAt: { type: Date },
      keyHint: { type: String }, // last 4 characters of the API key, to recognise it
      stats: { type: mongoose.Schema.Types.Mixed },
      checks: [checkSchema],
      passed: { type: Boolean, default: false },
      // The read-only key and secret, encrypted (utils/secretBox.js). Never returned by queries
      // unless explicitly selected; empty when the server has no encryption key set.
      secret: { type: String, select: false },
    },
    // Figures the owners checked themselves against statements or exchange history the person
    // showed them (an owner attestation, labelled as such for students). Ratios only.
    review: {
      stats: {
        trades: Number,
        months: Number,
        winRate: Number, // 0–1
        profitFactor: Number,
        maxDrawdown: Number, // 0–1
        positionSize: Number, // 0–1 of the account, optional
      },
      checked: { type: String, maxlength: 500 }, // what was looked at
      from: { type: Date },
      to: { type: Date },
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      at: { type: Date },
      removedAt: { type: Date },
      removedReason: { type: String, maxlength: 1000 },
    },
    // Owners check identity themselves (e.g. on the interview call). No documents are stored.
    identity: {
      verified: { type: Boolean, default: false },
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      at: { type: Date },
      note: { type: String, maxlength: 500 },
    },
    decision: {
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      at: { type: Date },
      reason: { type: String, maxlength: 1000 },
      override: { type: Boolean, default: false }, // appointed without a passed record
    },
  },
  { timestamps: true }
);

export default mongoose.models.MentorApplication || mongoose.model("MentorApplication", mentorApplicationSchema);
