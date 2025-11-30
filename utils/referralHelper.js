// utils/referralHelper.js

import User from "../models/User.js";
import ReferralHistory from "../models/ReferralHistory.js";
import VipHistory from "../models/VipHistory.js";
import { addVipPoints } from "./vipHelper.js"; // your existing VIP logic

// -----------------------------------------
// 🔹 REFERRAL REWARD TABLE
// -----------------------------------------
const referralRules = {
  level1: {
    register: { bonus: 0, points: 500 },
    trade: { percent: 0.02, points: 100 },
    deposit: { percent: 0.05, points: 200 },
  },
  level2: {
    register: { bonus: 0, points: 50 },
    trade: { percent: 0.05, points: 200 },
    deposit: { percent: 0.1, points: 500 },
  },
};

// -----------------------------------------
// 🔹 MILESTONE REWARD TABLE
// -----------------------------------------
const milestoneRewards = [
  { count: 5, bonus: 0, points: 1000 },
  { count: 10, bonus: 0, points: 2000 },
  { count: 50, bonus: 100, points: 5000 },
  { count: 100, bonus: 500, points: 10000 },
];

// For second-level milestones (chain referrals)
const chainMilestoneRewards = [
  { count: 5, bonus: 0, points: 500 },
  { count: 10, bonus: 0, points: 1000 },
  { count: 50, bonus: 10, points: 2000 },
  { count: 100, bonus: 50, points: 50000 },
];

// -----------------------------------------
// 🔹 MAIN REFERRAL HANDLER
// -----------------------------------------
export const handleReferralEvent = async (referralUserId, action, amount = 0) => {
  try {
    const referredUser = await User.findById(referralUserId);
    if (!referredUser?.referredBy) return;

    const referrer = await User.findOne({ referralCode: referredUser.referredBy });
    if (!referrer) return;

    // ----- LEVEL 1 -----
    const level1Reward = referralRules.level1[action];
    let bonus = 0;
    let points = 0;

    if (action === "trade" || action === "deposit") {
      bonus = amount * (level1Reward.percent || 0);
      points = level1Reward.points;
    } else {
      bonus = level1Reward.bonus;
      points = level1Reward.points;

      // If new user registers — increase ref count
      referrer.referralCount = (referrer.referralCount || 0) + 1;
    }

    // Update stats
    referrer.referralEarnings += bonus;
    referrer.referralPoints += points;
    await referrer.save();

    // Add VIP points
    await addVipPoints(referrer._id, points, "referral", `Level 1 ${action}`);

    // Log event
    await ReferralHistory.create({
      user: referrer._id,
      referredUser: referredUser._id,
      level: 1,
      action,
      reward: bonus,
      vipPoints: points,
      message: `Level 1 ${action} reward`,
    });

    // ---- MILESTONE CHECK for Level 1 ----
    if (action === "register") {
      const milestone = milestoneRewards.find(m => m.count === referrer.referralCount);
      if (milestone) {
        referrer.referralEarnings += milestone.bonus;
        referrer.referralPoints += milestone.points;
        await referrer.save();

        await addVipPoints(referrer._id, milestone.points, "referral", `Referral milestone: ${milestone.count}+`);

        await ReferralHistory.create({
          user: referrer._id,
          level: 1,
          action: "milestone",
          reward: milestone.bonus,
          vipPoints: milestone.points,
          message: `Milestone reward for reaching ${milestone.count} referrals`,
        });
      }
    }

    // ----- LEVEL 2 (CHAIN REFERRAL) -----
    const upperReferrer = await User.findOne({ referralCode: referrer.referredBy });
    if (upperReferrer) {
      const level2Reward = referralRules.level2[action];
      let bonus2 = 0;
      let points2 = 0;

      if (action === "trade" || action === "deposit") {
        bonus2 = amount * (level2Reward.percent || 0);
        points2 = level2Reward.points;
      } else {
        bonus2 = level2Reward.bonus;
        points2 = level2Reward.points;

        // Count chain referrals
        upperReferrer.referralCount = (upperReferrer.referralCount || 0) + 1;
      }

      upperReferrer.referralEarnings += bonus2;
      upperReferrer.referralPoints += points2;
      await upperReferrer.save();

      await addVipPoints(upperReferrer._id, points2, "referral", `Level 2 ${action}`);

      await ReferralHistory.create({
        user: upperReferrer._id,
        referredUser: referrer._id,
        level: 2,
        action,
        reward: bonus2,
        vipPoints: points2,
        message: `Level 2 ${action} reward`,
      });

      // ---- MILESTONE CHECK for Level 2 ----
      if (action === "register") {
        const chainMilestone = chainMilestoneRewards.find(m => m.count === upperReferrer.referralCount);
        if (chainMilestone) {
          upperReferrer.referralEarnings += chainMilestone.bonus;
          upperReferrer.referralPoints += chainMilestone.points;
          await upperReferrer.save();

          await addVipPoints(
            upperReferrer._id,
            chainMilestone.points,
            "referral",
            `Chain milestone: ${chainMilestone.count}+`
          );

          await ReferralHistory.create({
            user: upperReferrer._id,
            level: 2,
            action: "milestone",
            reward: chainMilestone.bonus,
            vipPoints: chainMilestone.points,
            message: `Chain milestone reward for reaching ${chainMilestone.count}+ referrals`,
          });
        }
      }
    }
  } catch (err) {
    console.error("❌ Referral event error:", err);
  }
};
