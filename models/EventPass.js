// models/EventPass.js
// A member's pass for one event, seminar tier or weekend class, bought through the catalogue
// cart. Travel-pack holders add the details the owners need to book their trip.
import mongoose from "mongoose";

const passSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tier: { type: String, required: true },
    invoice: { type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" },
    priceUsd: { type: Number },
    status: { type: String, enum: ["active", "refunded"], default: "active" },
    // Weekend classes: made by using a class ticket when joining (no invoice of its own).
    viaTicket: { type: Boolean, default: false },
    // Travel packs: what the owners need to book flights and the hotel. No passport numbers.
    travel: {
      fullName: { type: String, maxlength: 120 },
      departure: { type: String, maxlength: 160 },
      nationality: { type: String, maxlength: 80 },
      phone: { type: String, maxlength: 40 },
      dietary: { type: String, maxlength: 300 },
      notes: { type: String, maxlength: 1000 },
      updatedAt: { type: Date },
    },
  },
  { timestamps: true }
);
passSchema.index({ event: 1, user: 1, tier: 1 }, { unique: true });

export default mongoose.models.EventPass || mongoose.model("EventPass", passSchema);
