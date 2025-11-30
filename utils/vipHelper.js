// utils/vipHelper.js
import { vipRequirements } from "../config/vipConfig.js";

// Main VIP ladder
export const vipLevels = [
  { level: 0, name: "Beginner",     color: "gray",    icon: "🥉", points: 0 },
  { level: 1, name: "Amateur",      color: "green",   icon: "🥈", points: 1000 },
  { level: 2, name: "Senior",       color: "blue",    icon: "💠", points: 5000 },
  { level: 3, name: "Talented",     color: "purple",  icon: "🔮", points: 10000 },
  { level: 4, name: "Expert",       color: "yellow",  icon: "⭐", points: 50000 },
  { level: 5, name: "Professional", color: "red",     icon: "⭐", points: 100000 },
  { level: 6, name: "Master",       color: "rainbow", icon: "🌈", points: 500000 },
  { level: 7, name: "Legendary",    color: "rainbow", icon: "🌈", points: 1000000 },
  { level: 8, name: "Eternal",      color: "rainbow", icon: "🌈", points: 10000000 },
];

// 👉 Existing function – keeps your current level-up logic
export function addVipPoints(user, points) {
  user.vipPoints = (user.vipPoints || 0) + points;

  // vipLevel is numeric (0–8) in DB
  if (typeof user.vipLevel !== "number") {
    user.vipLevel = 0;
  }

  while (
    user.vipLevel < vipRequirements.length - 1 &&
    user.vipPoints >= vipRequirements[user.vipLevel + 1]
  ) {
    user.vipLevel++;
  }

  return user;
}

// 👉 Existing function – still used internally
export function getVipStatus(points) {
  let current = vipLevels[0];
  let next = null;

  for (let i = 0; i < vipLevels.length; i++) {
    if (points >= vipLevels[i].points) {
      current = vipLevels[i];
      next = vipLevels[i + 1] || null;
    }
  }

  return { current, next };
}

/**
 * ✅ NEW HELPER: get status for a WHOLE USER
 * - Never shows below their saved vipLevel
 * - Supports vipLevel as number OR name
 * - Returns adjusted points + progress
 */
export function getVipStatusForUser(user) {
  let rawPoints = user.vipPoints || 0;

  // Resolve stored VIP level index
  let storedIndex = 0;

  if (typeof user.vipLevel === "number") {
    storedIndex = Math.max(
      0,
      Math.min(vipLevels.length - 1, user.vipLevel)
    );
  } else if (typeof user.vipLevel === "string") {
    const match = vipLevels.find(
      (v) => v.name.toLowerCase() === user.vipLevel.toLowerCase()
    );
    if (match) storedIndex = match.level;
  }

  const storedLevelDef = vipLevels[storedIndex] || vipLevels[0];

  // 🔒 Never let effective points be BELOW the minimum for their saved level
  const effectivePoints = Math.max(rawPoints, storedLevelDef.points);

  // Re-use existing status logic
  const { current, next } = getVipStatus(effectivePoints);

  // Progress between current → next
  let progress = 100;
  if (next) {
    const span = next.points - current.points;
    const gained = effectivePoints - current.points;
    progress = span > 0 ? Math.min(100, Math.round((gained / span) * 100)) : 100;
  }

  return {
    current,        // full VIP level object
    next,           // next VIP level object or null
    points: effectivePoints,
    progress,       // 0–100
    storedIndex,    // index from stored vipLevel
  };
}

// get Vip Points for Live trade
export function getVipPointsForLiveTrade(capital) {
  if (capital >= 10000) return 10000;
  if (capital >= 5001) return 5000;
  if (capital >= 1001) return 3000;
  if (capital >= 501) return 1000;
  if (capital >= 302) return 500;
  if (capital >= 101) return 200;
  if (capital >= 1) return 100;
  return 0;
}


/**
 * Handles the referral reward flow when a new user registers.
 * (left as-is – this was already in your file)
 */
export const handleReferralEvent = async (referredUserId, eventType) => {
  try {
    const referredUser = await User.findById(referredUserId).populate("referredBy");
    if (!referredUser || !referredUser.referredBy) return;

    const referrer = await User.findById(referredUser.referredBy);
    if (!referrer) return;

    // 🎯 Calculate VIP points for referral
    const points = getReferralVipPoints(1);
    referrer.vipPoints = (referrer.vipPoints || 0) + points;

    await referrer.save();

    // 💾 Log in VipHistory
    await VipHistory.create({
      user: referrer._id,
      source: "referral",
      points,
      details: `Referred user ID: ${referredUserId}`,
    });

    console.log(`✅ Added ${points} VIP points to ${referrer.username}`);
  } catch (err) {
    console.error("❌ handleReferralEvent error:", err);
  }
};
