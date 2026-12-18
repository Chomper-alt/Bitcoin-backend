// models/Family.js
// A family: a host and up to four members learning with the host's mentor. The host pays the
// mentorship plan and a monthly family plan; members have access while both are paid.
import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    joinedAt: { type: Date, required: true },
    agreementVersion: String,
    invite: { type: mongoose.Schema.Types.ObjectId, ref: "FamilyInvite" },
  },
  { _id: false }
);

const familySchema = new mongoose.Schema(
  {
    host: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: ["open", "closed"], default: "open", index: true },
    // The plan that sets the places. Before the first payment it's the host's choice; after
    // that it's the plan last paid for.
    tier: { type: String, required: true },
    members: { type: [memberSchema], default: [] },
    agreementVersion: String, // accepted by the host when starting the family
    paidUntil: Date,
    paidChain: String,
    invoices: [{ type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice" }],
    closedAt: Date,
    closedReason: { type: String, maxlength: 500 },
  },
  { timestamps: true }
);
familySchema.index({ "members.user": 1 });

export default mongoose.models.Family || mongoose.model("Family", familySchema);
