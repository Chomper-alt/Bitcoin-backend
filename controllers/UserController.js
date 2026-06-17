// controllers/userController.js
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import PhoneToken from "../models/PhoneToken.js"

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ msg: "User not found" });

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const vipLevel = user.vipLevel || 0;

    const vipMap = [
      "Beginner",
      "Amateur",
      "Senior",
      "Talented",
      "Expert",
      "Professional",
      "Master",
      "Legendary",
      "Eternal",
    ];

    res.json({
      id: user._id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      country: user.country,
      role: user.role,
      isAdmin: user.role === "admin",

      vipLevel: vipLevel,
      vipLevelNumber: vipLevel,
      vipTitle: vipMap[vipLevel],
      vipBadge: vipMap[vipLevel],

      referralCode: user.referralCode,
      referredBy: user.referredBy,

      profileImage: user.profileImage
        ? `${baseUrl}${
            user.profileImage.startsWith("/uploads")
              ? user.profileImage
              : `/uploads/${user.profileImage}`
          }`
        : `${baseUrl}/default-avatar.png`,
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// ---------- UPDATE THEME -----------
export const updateTheme = async (req, res) => {
  try {
    const { theme } = req.body;
    if (!["light", "dark"].includes(theme))
      return res.status(400).json({ msg: "Invalid theme" });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    user.theme = theme;


    // ✅ Make sure country stays intact
    if (!user.country) {
      user.country = { code: "", name: "" };
    }

    await user.save();
    res.json({ msg: "Theme updated", theme: user.theme });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ------------ UPLOAD PROFILE PICTURE -----------
export const uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ msg: "User not found" });

    // Store relative path in DB
    user.profileImage = `/uploads/${req.file.filename}`;
    await user.save();

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const fullUrl = `${baseUrl}${user.profileImage}`;

    res.json({
      msg: "Profile photo updated",
      imageUrl: fullUrl, // ✅ always full URL
    });
  } catch (err) {
    console.error("uploadProfileImage error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};



// ------------------ CHANGE PASSWORD ----------
export const changePassword = async (req, res) => {
  try {
    const currentPassword = req.body.currentPassword ?? req.body.oldPassword;
    const newPassword = req.body.newPassword;

    if (!currentPassword || !newPassword)
      return res.status(400).json({ msg: "Please provide all fields" });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    // Compare current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Current password is incorrect" });

    // ❗ ONLY assign the new password (plain)
    // Mongoose pre-save hook will hash it once.
    user.password = newPassword;

    await user.save();

    res.json({ msg: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ---------------------- PHONE NUMBER REQUEST ----------------------
export const requestPhoneChange = async (req, res) => {
  try {
    const { email } = req.body;

    // ensure email matches logged-in user’s email
    if (!email || email !== req.user.email) {
      return res.status(400).json({ msg: "Email must match your registered email" });
    }

   const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    // create verification token
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = Date.now() + 1000 * 60 * 15; // 15 minutes expiry

    // store token in DB
    await PhoneToken.create({
      user: user._id,
      token,
      expiresAt,
    });

    // send email with link
    const transporter = nodemailer.createTransport({
      service: "gmail", // or your SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const verificationUrl = `${process.env.CLIENT_URL}/verify-phone/${token}`;
    const mailOptions = {
      from: `"No Reply" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Phone Number Change Request",
      html: `
        <p>Hello ${user.username},</p>
        <p>You requested to change your phone number. Click the link below to proceed:</p>
        <a href="${verificationUrl}">${verificationUrl}</a>
        <p>This link expires in 15 minutes.</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ msg: "Verification email sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ---------------------- PHONE VERIFY ----------------------
export const verifyPhoneChange = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPhone, confirmPhone } = req.body;

    if (!newPhone || !confirmPhone) {
      return res.status(400).json({ msg: "Please provide and confirm new phone number" });
    }
    if (newPhone !== confirmPhone) {
      return res.status(400).json({ msg: "Phone numbers do not match" });
    }

    // find token
    const phoneToken = await PhoneToken.findOne({ token });
    if (!phoneToken) {
      return res.status(400).json({ msg: "Invalid or expired token" });
    }

    // check expiry
    if (phoneToken.expiresAt < Date.now()) {
      await PhoneToken.deleteOne({ _id: phoneToken._id });
      return res.status(400).json({ msg: "Token has expired" });
    }

    // update user phone
    const user = await User.findById(phoneToken.user);
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    user.phone = newPhone;
    await user.save();

    // cleanup token
    await PhoneToken.deleteOne({ _id: phoneToken._id });

    res.json({ msg: "Phone number updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// Send reset email
export const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordToken = resetTokenHash;
    user.resetPasswordExpire = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    const clientUrl = (process.env.CLIENT_URL || "https://metaxtrader.com").replace(/\/$/, "");
    const resetLink = `${clientUrl}/reset-password/${resetToken}`;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      to: user.email,
      subject: "Password Reset Request",
      html: `<p>You requested a password reset.</p>
             <p>Click <a href="${resetLink}">here</a> to reset your password.</p>`,
    });

    res.json({ msg: "Password reset email sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Handle reset
export const resetPasswordWithToken = async (req, res) => {
  try {
    const { token } = req.params;
    const newPassword = req.body.newPassword || req.body.password;

    const resetTokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: resetTokenHash,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) return res.status(400).json({ msg: "Invalid or expired token" });

    if (!newPassword) return res.status(400).json({ msg: "New password is required" });

    // Assign plain password; User model pre-save hook hashes it once.
    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({ msg: "Password reset successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

