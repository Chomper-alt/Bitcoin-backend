import mongoose from "mongoose";

const phoneTokenSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  token: { type: String, required: true },
  expiresAt: { type: Date, required: true },
});

const PhoneToken = mongoose.model("PhoneToken", phoneTokenSchema);
export default PhoneToken;
