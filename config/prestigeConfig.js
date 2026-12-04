// config/prestigeConfig.js
// VIP: a member's trader prestige. It measures learning progress only. It gives no
// financial benefit and unlocks no deposits, withdrawals, real-money trading, copy trading
// or signals. Each level gives a profile badge and an app theme.

// Experience points for each achievement.
export const XP = {
  practiceWin: 10, // a practice trade closed in profit (any amount)
  chapter: 10, // a chapter read to the end
  book: 100, // every chapter of a book read
  track: 500, // every book of a fully published track finished
};

// Levels, the XP each needs, and the app theme it unlocks.
export const LEVELS = [
  { level: 0, name: "Beginner", xp: 0, theme: "classic" },
  { level: 1, name: "Amateur", xp: 250, theme: "cyan" },
  { level: 2, name: "Senior", xp: 1000, theme: "indigo" },
  { level: 3, name: "Talented", xp: 2500, theme: "violet" },
  { level: 4, name: "Expert", xp: 5000, theme: "amber" },
  { level: 5, name: "Professional", xp: 10000, theme: "magenta" },
  { level: 6, name: "Master", xp: 17500, theme: "gold" },
  { level: 7, name: "Legendary", xp: 27500, theme: "aurora" },
  { level: 8, name: "Eternal", xp: 40000, theme: "eternal" },
];

export const THEMES = LEVELS.map((l) => l.theme);
export const DEFAULT_THEME = "classic";
