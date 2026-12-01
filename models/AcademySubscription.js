// models/AcademySubscription.js
// A paid access period to the Trading Academy. Created only by the payment checker
// when an invoice is confirmed on the blockchain; there is no admin route that creates one.
import mongoose from "mongoose";

const academySubscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    plan: { type: String, required: true },
    chain: { type: String, required: true, index: true }, // network that paid; access only counts on that network
    invoice: { type: mongoose.Schema.Types.ObjectId, ref: "AcademyInvoice", required: true, unique: true },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true, index: true },
  },
  { timestamps: true }
);

const AcademySubscription =
  mongoose.models.AcademySubscription || mongoose.model("AcademySubscription", academySubscriptionSchema);
export default AcademySubscription;
