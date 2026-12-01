// models/AcademyAddressCounter.js
// Next unused receiving-address index for each fee wallet. Incremented atomically,
// so two buyers can never be given the same new address.
import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true }, // chain + first 16 chars of the key
  next: { type: Number, default: 0 },
});

const AcademyAddressCounter =
  mongoose.models.AcademyAddressCounter || mongoose.model("AcademyAddressCounter", counterSchema);
export default AcademyAddressCounter;
