// services/mentorLabels.js
// What students are told about a mentor's trading record. Each label says who checked it:
//   exchange  the site measured it from a read-only exchange connection (nobody typed the numbers)
//   reviewed  the owners looked at the mentor's statements themselves and entered the figures
//   none      nothing has been checked
// Every appointed mentor's identity was checked by the owners, whichever way they were hired.
export const RECORD_LABELS = {
  exchange: "Exchange-verified record",
  reviewed: "Record reviewed by MetaTrader X",
  none: "Record not verified",
};

export const recordLevel = (mentorship) => (mentorship?.verified ? "exchange" : mentorship?.reviewed ? "reviewed" : "none");

export const reviewActive = (review) => Boolean(review?.at && !review?.removedAt);

/** The mentor's own profile picture (as stored), or null for the default avatar. */
export const mentorPhoto = (user) => {
  const src = typeof user?.profileImage === "string" ? user.profileImage.trim() : "";
  return src && !/default-avatar/i.test(src) ? src : null;
};
