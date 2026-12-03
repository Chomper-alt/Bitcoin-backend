// models/ProfilePhoto.js
// Members' profile pictures, kept in the database so they survive restarts and redeploys
// (the server's own disk is wiped each time). One small JPEG/PNG per member.
import mongoose from "mongoose";

const profilePhotoSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    contentType: { type: String, enum: ["image/jpeg", "image/png"], required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.ProfilePhoto || mongoose.model("ProfilePhoto", profilePhotoSchema);
