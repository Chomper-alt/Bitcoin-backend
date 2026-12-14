// models/CollectibleCopy.js
// One numbered copy of a collectible and who owns it, with how it was acquired and its history.
// Copies can't be sold or passed between members; admins can gift new copies or revoke one.
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    event: { type: String, enum: ["purchased", "gifted", "revoked"], required: true },
    to: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    invoice: { type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" },
    note: { type: String, maxlength: 500 },
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const copySchema = new mongoose.Schema(
  {
    collectible: { type: mongoose.Schema.Types.ObjectId, ref: "Collectible", required: true, index: true },
    serial: { type: Number, required: true },
    uid: { type: String, required: true, unique: true }, // e.g. MTX-7F3A2C-0012
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: ["owned", "revoked"], default: "owned" },
    acquired: {
      how: { type: String, enum: ["purchase", "gift"], required: true },
      invoice: { type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" },
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      note: { type: String, maxlength: 500 },
      at: { type: Date, default: Date.now },
    },
    history: [eventSchema],
  },
  { timestamps: true }
);
copySchema.index({ collectible: 1, serial: 1 }, { unique: true });

export default mongoose.models.CollectibleCopy || mongoose.model("CollectibleCopy", copySchema);
