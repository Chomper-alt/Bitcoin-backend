// models/MentorshipMessage.js
// A chat message between a mentor and a student, or from a MetaTrader X moderator. Messages that
// look like contact details, payments or account access outside the site are flagged for a
// moderator; they're still delivered. Nothing in the app edits or deletes messages.
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    thread: { type: mongoose.Schema.Types.ObjectId, ref: "MentorshipThread", required: true, index: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    role: { type: String, enum: ["student", "mentor", "moderator"], required: true },
    text: { type: String, required: true, maxlength: 2000 },
    lang: { type: String, maxlength: 8 }, // the sender's chat language, for the Translate button
    flags: [{ type: String }],
    review: {
      status: { type: String, enum: ["open", "cleared", "actioned"] },
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      at: { type: Date },
      note: { type: String, maxlength: 1000 },
    },
  },
  { timestamps: true }
);
messageSchema.index({ thread: 1, createdAt: 1 });
messageSchema.index({ "review.status": 1, createdAt: -1 });

export default mongoose.models.MentorshipMessage || mongoose.model("MentorshipMessage", messageSchema);
