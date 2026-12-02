// models/MentorApplication.js
// A career-style application to become a mentor. Owners review and interview; an admin
// appoints or rejects. The trading record is measured from a read-only exchange connection.
import mongoose from "mongoose";

const checkSchema = new mongoose.Schema(
  { id: String, label: String, required: String, actual: String, passed: Boolean },
  { _id: false }
);

const mentorApplicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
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
