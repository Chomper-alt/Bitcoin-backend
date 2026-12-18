// models/FamilyInvite.js
// An invite to join a family: to one member found by username, or a link the host sends
// themselves. A link works once and only its hash is stored.
import mongoose from "mongoose";

const inviteSchema = new mongoose.Schema(
  {
    family: { type: mongoose.Schema.Types.ObjectId, ref: "Family", required: true, index: true },
    host: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    kind: { type: String, enum: ["user", "link"], required: true },
    invitee: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true }, // "user" invites
    tokenHash: { type: String, index: true, sparse: true }, // "link" invites
    status: { type: String, enum: ["pending", "accepted", "declined", "cancelled"], default: "pending", index: true },
    expiresAt: { type: Date, required: true },
    answeredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    answeredAt: Date,
  },
  { timestamps: true }
);

export default mongoose.models.FamilyInvite || mongoose.model("FamilyInvite", inviteSchema);
