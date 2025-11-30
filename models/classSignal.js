import mongoose from "mongoose";

const classSignalSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      enum: ["Beginner", "Bronze", "Silver", "Gold", "Diamond", "Platinum", "Eternal"],
      required: true,
    },
    duration: { type: Number, required: true }, // in days
    profitRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },
    code: { type: String, unique: true, required: true }, // one-time code
    isUsed: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const ClassSignal =
  mongoose.models.ClassSignal || mongoose.model("ClassSignal", classSignalSchema);

export default ClassSignal;
