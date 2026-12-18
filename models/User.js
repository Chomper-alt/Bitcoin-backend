import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    phone: { type: String, required: true },

    country: {
      name: { type: String, required: true },
      code: { type: String, required: true },
    },

    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: { type: String, enum: ["user", "admin"], default: "user" },
    // Chosen at sign-up. Personal: one learner. Business: a mentor applicant (no fee; the owners
    // still review them and they connect a read-only exchange key). Family: a host who starts a
    // family and pays for it. Members of a family keep their own personal accounts.
    accountType: { type: String, enum: ["personal", "business", "family"], default: "personal" },

    profileImage: {
      type: String,
      default: function () {
        const baseUrl = process.env.BASE_URL || "http://localhost:5000";
        return `${baseUrl}/uploads/default-avatar.png`;
      },
    },



    vipLevel: { type: Number, default: 0 },   // old points system; VIP is now worked out in services/prestige.js
    vipTheme: { type: String }, // app theme chosen from those the member's VIP level unlocks
    vipPoints: { type: Number, default: 0 },  // points earned

    // ✅ Single-use signal redemption
    redeemedSignal: {
      code: { type: String },
      level: { type: String },
      expiresAt: { type: Date },
      expectedProfit: { type: mongoose.Schema.Types.Mixed },
      commissionRate: { type: Number },
      redeemedAt: { type: Date },
    },

    // ✅ Auto-generate referral code if none provided
    referralCode: {
      type: String,
      required: true,
      default: function () {
        return Math.random().toString(36).substring(2, 8).toUpperCase();
      },
    },
    
    referredBy: { type: String }, // referralCode of inviter
    referralCount: { type: Number, default: 0 },
    referralEarnings: { type: Number, default: 0 },
    referralPoints: { type: Number, default: 0 },


    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date },

    copyTradeFailedAttempts: { type: Number, default: 0 },
    copyTradeLockedUntil: { type: Date },

    // Mentorship program role, separate from the site role above. Mentors are appointed by
    // an admin after review; `verified` is false when appointed without a passed record.
    mentorship: {
      role: { type: String, enum: ["student", "mentor", null], default: null },
      verified: { type: Boolean, default: false }, // exchange record passed the standards
      reviewed: { type: Boolean, default: false }, // owners reviewed the record themselves
      rulesPending: { type: Boolean, default: false }, // added by the owners; hasn't accepted the rules yet
      since: { type: Date },
      suspended: { type: Boolean, default: false },
      accepting: { type: Boolean, default: true }, // mentor takes new students
      capacity: { type: Number, default: 5, min: 1, max: 30 }, // students at once
      chatLanguage: { type: String, maxlength: 8 }, // for the chat's Translate button
    },

    isActive: { type: Boolean, default: true },
    isSuspended: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ✅ Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (err) {
    next(err);
  }
});

// ✅ Prevent OverwriteModelError
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
