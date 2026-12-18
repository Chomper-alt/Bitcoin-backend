// models/AcademyInvoice.js
// One Bitcoin payment request for a Trading Academy plan. Each invoice has its own
// receiving address from the fee wallet, so a payment can only match one buyer.
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    txid: { type: String, required: true },
    sats: { type: Number, required: true },
    confirmations: { type: Number, default: 0 },
    blockHeight: { type: Number },
  },
  { _id: false }
);

const academyInvoiceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    plan: { type: String, required: true },
    // What the invoice pays for: an Academy plan, a mentorship enrolment, or an HPDM program
    // (its assessment fee or one month).
    product: { type: String, enum: ["academy", "mentorship", "hpdm", "shop", "family"], default: "academy" },
    shopItems: [{ type: String }], // shop: every item in the cart this invoice pays for
    // Shop: cart items that couldn't be delivered after payment (a collectible sold out first). Refund them.
    shopIssues: [{ item: String, name: String, priceUsd: Number, reason: String, at: Date, resolved: { type: Boolean, default: false } }],
    enrolment: { type: mongoose.Schema.Types.ObjectId, ref: "MentorshipEnrolment" },
    hpdm: { type: mongoose.Schema.Types.ObjectId, ref: "HpdmProgram" },
    family: { type: mongoose.Schema.Types.ObjectId, ref: "Family" },
    planLabel: { type: String }, // for invoices priced per program (HPDM) rather than from a plan list
    priceUsd: { type: Number, required: true }, // what the buyer pays, after any referral discount
    listPriceUsd: { type: Number }, // the plan's normal price
    discountPct: { type: Number, default: 0 }, // referral discount applied, in percent
    btcUsd: { type: Number, required: true }, // exchange rate locked at creation
    amountSats: { type: Number, required: true },
    chain: { type: String, required: true },
    address: { type: String, required: true, index: true },
    addressIndex: { type: Number, required: true },
    status: { type: String, enum: ["pending", "paid", "expired", "superseded"], default: "pending", index: true },
    expiresAt: { type: Date, required: true },
    watchUntil: { type: Date, required: true }, // late payments are still recognised until this date
    receivedSats: { type: Number, default: 0 }, // confirmed
    pendingSats: { type: Number, default: 0 }, // seen but not yet confirmed
    payments: { type: [paymentSchema], default: [] },
    paidAt: { type: Date },
    receiptNumber: { type: String, unique: true, sparse: true },
    termsVersion: { type: String, required: true },
    termsAcceptedAt: { type: Date, required: true },
    lastCheckedAt: { type: Date },
    lastCheckError: { type: String },
  },
  { timestamps: true }
);

academyInvoiceSchema.index({ status: 1, watchUntil: 1 });

const AcademyInvoice = mongoose.models.AcademyInvoice || mongoose.model("AcademyInvoice", academyInvoiceSchema);
export default AcademyInvoice;
