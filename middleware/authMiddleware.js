import jwt from "jsonwebtoken";
import User from "../models/User.js";

const blacklistedTokens = new Set();

export const blacklistToken = (token) => {
  blacklistedTokens.add(token);
};

export const isTokenBlacklisted = (token) => blacklistedTokens.has(token);

export const protect = async (req, res, next) => {
  try {
    let token =
      req.headers.authorization?.startsWith("Bearer")
        ? req.headers.authorization.split(" ")[1]
        : req.cookies?.jwt;

    if (!token) {
      return res.status(401).json({ message: "Access token required" });
    }

    if (isTokenBlacklisted(token)) {
      return res.status(401).json({ message: "Token is blacklisted, please log in again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Consistent with login payload (_id)
    const user = await User.findById(decoded._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    console.error("Auth error:", err);
    res.status(403).json({ message: "Invalid or expired token" });
  }
};

export const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }
  next();
};

export const requireAdmin = adminOnly;
