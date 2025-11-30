// migration/fixReferralCode.js
import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import crypto from "crypto";
import { fileURLToPath } from "url";
import User from "../models/User.js"; // adjust path if needed

// Load .env from parent directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

const fixReferralCodes = async () => {
  try {
    // ✅ connect to DB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // ✅ find users missing referralCode
    const usersWithoutCode = await User.find({ referralCode: { $exists: false } });

    console.log(`Found ${usersWithoutCode.length} users without referral codes.`);

    for (const user of usersWithoutCode) {
      const newCode = crypto.randomBytes(4).toString("hex");
      user.referralCode = newCode;
      await user.save();
      console.log(`✅ Updated ${user.email} with referral code ${newCode}`);
    }

    console.log("🎉 All missing referral codes have been fixed!");
    await mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error updating referral codes:", err);
  }
};

fixReferralCodes();
