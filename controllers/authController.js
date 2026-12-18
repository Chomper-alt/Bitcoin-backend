import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { handleReferralEvent } from "../utils/vipHelper.js";
import { badgeFor, currentTheme } from "../services/prestige.js";
import { accountBlocked, blacklistToken } from "../middleware/authMiddleware.js";
import { profileImageUrl } from "../utils/profilePhoto.js";

// ==================== TOKEN GENERATOR ====================
const generateToken = (user) =>
  jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// ==================== REGISTER ====================
export const register = async (req, res) => {
  try {
    const {
      username,
      firstName,
      lastName,
      phone,
      country,
      email,
      password,
      referredBy,
      accountType,
    } = req.body;
    const type = ["personal", "business", "family"].includes(accountType) ? accountType : "personal";

    if (!username || !firstName || !lastName || !phone || !country || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let parsedCountry = country;
    if (typeof country === "string") {
      try {
        parsedCountry = JSON.parse(country);
      } catch {
        parsedCountry = { name: country, code: "" };
      }
    }

    if (!parsedCountry?.name) {
      return res.status(400).json({ message: "Invalid country format" });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: "Email or username already in use" });
    }

    // Store the plain password and let the User model pre-save hook hash it once.
    // Hashing here as well would double-hash new users and make correct login passwords fail.
    const referralCode = crypto.randomBytes(4).toString("hex");

    const newUser = await User.create({
      username,
      firstName,
      lastName,
      phone,
      country: { name: parsedCountry.name, code: parsedCountry.code },
      email,
      password,
      referralCode,
      referredBy: referredBy || null,
      accountType: type,
      // Never take the role from the request: anyone could sign up as an admin.
      // Admins are promoted afterwards through the admin-only role endpoint.
      role: "user",
    });

    if (newUser.referredBy) {
      await handleReferralEvent(newUser._id, "register");
    }

    const token = generateToken(newUser);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        phone: newUser.phone,
        country: newUser.country,
        role: newUser.role,
        referralCode: newUser.referralCode,
        referredBy: newUser.referredBy,
        accountType: newUser.accountType,
      },
    });
  } catch (err) {
    console.error("❌ Register Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ==================== LOGIN ====================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(404).json({ message: "No user found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });
    const blocked = accountBlocked(user);
    if (blocked) return res.status(403).json({ message: blocked });

    const token = generateToken(user);

    // Build base URL
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    // VIP is learning prestige, worked out from reading and practice (services/prestige.js).
    const vip = await badgeFor(user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone || "",
        country: user.country?.name || "",
        countryCode: user.country?.code || "",

        vipLevel: vip.level,
        vipLevelNumber: vip.level,
        vipTitle: vip.name,
        vipBadge: vip.name,
        vipXp: vip.xp,
        vipTheme: await currentTheme(user, vip.level),

        referralCode: user.referralCode || "",
        referredBy: user.referredBy || null,

        profileImage: profileImageUrl(user, baseUrl),

        role: user.role,
        isAdmin: user.role === "admin",
        accountType: user.accountType || "personal",
        mentor: user.mentorship?.role === "mentor",
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};



// ==================== LOGOUT ====================
export const logout = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (token) {
      blacklistToken(token); // Only if you use token blacklisting
    }

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });

  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};


// ==================== FORGOT PASSWORD ====================
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const normalizedEmail = String(email || "").trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.json({
        message: "If that email exists, we sent a reset link.",
      });
    }

    // Generate token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordToken = resetTokenHash;
    user.resetPasswordExpire = Date.now() + 1000 * 60 * 15; // 15 mins
    await user.save();

    const clientUrl = (process.env.CLIENT_URL || "https://metaxtrader.com").replace(/\/$/, "");
    const resetUrl = `${clientUrl}/reset-password/${resetToken}`;

    // Send email
    const transporter = nodemailer.createTransport({
      service: "gmail", // or SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      to: user.email,
      from: process.env.EMAIL_USER,
      subject: "Password Reset",
      html: `<p>You requested a password reset</p>
             <p><a href="${resetUrl}">Click here to reset</a></p>`,
    });

    res.json({ message: "Reset email sent" });
  } catch (err) {
    console.error("❌ Forgot Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ==================== RESET PASSWORD ====================
export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const password = req.body.password || req.body.newPassword;

    if (!token || !password) {
      return res.status(400).json({ message: "Reset token and password are required" });
    }

    const hashed = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ message: "Invalid or expired token" });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    console.error("❌ Reset Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
