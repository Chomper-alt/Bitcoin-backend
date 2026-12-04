// models/Review.js
// Members' reviews of MetaTrader X. Only members who finished the published books in Academy
// Tracks 1–5 can write one (services/reviews.js), so every review comes from someone who used it.
// One review per member; they can edit or delete it. The owners can hide a review that breaks the
// rules (abuse, contact details, spam), with a reason, but never edit what a member wrote.
import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, maxlength: 1000, required: true },
    booksRead: { type: Number, default: 0 }, // Academy books finished when the review was last saved
    status: { type: String, enum: ["published", "hidden"], default: "published" },
    hidden: {
      reason: { type: String, maxlength: 500 },
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      at: { type: Date },
    },
  },
  { timestamps: true }
);

reviewSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Review || mongoose.model("Review", reviewSchema);
