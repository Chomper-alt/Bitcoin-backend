// services/mentorLabels.js
// What students are told about a mentor's trading record. Each label says who checked it:
//   exchange  the site measured it from a read-only exchange connection (nobody typed the numbers)
//   reviewed  the owners looked at the mentor's statements themselves and entered the figures
//   none      nothing has been checked
// Every appointed mentor's identity was checked by the owners, whichever way they were hired.
import { ownPhoto } from "../utils/profilePhoto.js";
export const RECORD_LABELS = {
  exchange: "Exchange-verified record",
  reviewed: "Record reviewed by MetaTrader X",
  none: "Record not verified",
};

export const recordLevel = (mentorship) => (mentorship?.verified ? "exchange" : mentorship?.reviewed ? "reviewed" : "none");

export const reviewActive = (review) => Boolean(review?.at && !review?.removedAt);

/** The mentor's own profile picture, or null (no picture, the default avatar, or a lost file). */
export const mentorPhoto = (user) => ownPhoto(user);
