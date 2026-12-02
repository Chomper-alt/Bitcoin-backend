// models/AcademyRead.js
// One row per member per chapter: when they first opened it, and when they finished
// reading it. Finished chapters decide which books unlock next (services/academyReading.js).
import mongoose from "mongoose";

const academyReadSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: String, required: true },
    chapter: { type: String, required: true }, // chapter slug
    openedAt: { type: Date, required: true },
    readAt: { type: Date, default: null },
  },
  { timestamps: false }
);

academyReadSchema.index({ user: 1, book: 1, chapter: 1 }, { unique: true });

const AcademyRead = mongoose.models.AcademyRead || mongoose.model("AcademyRead", academyReadSchema);
export default AcademyRead;
