// config/vipConfig.js
export const vipRequirements = [0, 1000, 5000, 10000, 50000, 100000];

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



// 🎯 CopyTrading points
export function getCopyTradeVipPoints(earnedAmount) {
  // every $1000 earned = 100 points
  return Math.floor(earnedAmount / 1000) * 100;
}

export const getReferralVipPoints = (count = 1) => {
  return count * 500; // Adjust value if needed
};

