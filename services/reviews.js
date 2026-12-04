// services/reviews.js
// Member reviews. Anyone can read the published ones; only members who finished every published
// book in Academy Tracks 1–5 can write one, so reviews come from people who really used the
// Academy. Staff (owners and mentors) can't review the site they run.
import mongoose from "mongoose";
import Review from "../models/Review.js";
import "../models/User.js"; // for populate("user")
import { BOOKS, TRACKS } from "../academy/catalog.js";
import { readingState } from "./academyReading.js";
import { ownPhoto } from "../utils/profilePhoto.js";
import { checkPublicText } from "../utils/publicText.js";

export const REVIEW_REQUIREMENTS = { tracks: 5 };
const PAGE_SIZE = 10;

const fail = (status, message) => Object.assign(new Error(message), { status });
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isStaff = (user) => user.role === "admin" || user.mentorship?.role === "mentor";
const shortName = (u) => [u?.firstName, u?.lastName ? `${u.lastName[0]}.` : ""].filter(Boolean).join(" ") || "Member";

const requiredBooks = () => {
  const tracks = TRACKS.slice(0, REVIEW_REQUIREMENTS.tracks).map((t) => t.id);
  return BOOKS.filter((b) => b.published && tracks.includes(b.track));
};

/** Can this member write a review? Books finished in Tracks 1–5 (new books join as they're published). */
export async function reviewEligibility(user) {
  const books = requiredBooks();
  const { progress } = await readingState(user._id, { allOpen: true });
  const finished = books.filter((b) => (progress[b.id] || []).length >= b.chapters.length);
  const missing = books.filter((b) => !finished.includes(b));
  const staff = isStaff(user);
  return {
    eligible: !staff && books.length > 0 && missing.length === 0,
    staff,
    books: {
      tracks: REVIEW_REQUIREMENTS.tracks,
      required: books.length,
      finished: finished.length,
      next: missing.slice(0, 3).map((b) => ({ id: b.id, number: b.number, title: b.title })),
    },
  };
}

const ownView = (r) =>
  r && {
    id: String(r._id),
    rating: r.rating,
    comment: r.comment,
    status: r.status,
    hiddenReason: r.status === "hidden" ? r.hidden?.reason || null : null,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  };

export async function myReview(user) {
  const [eligibility, review] = await Promise.all([reviewEligibility(user), Review.findOne({ user: user._id })]);
  return { eligibility, review: ownView(review) };
}

export async function saveReview(user, body = {}) {
  const eligibility = await reviewEligibility(user);
  if (eligibility.staff) throw fail(403, "Owners and mentors can't review MetaTrader X");
  if (!eligibility.eligible) {
    throw fail(403, `Reviews open once you've read every published book in Academy Tracks 1–${REVIEW_REQUIREMENTS.tracks}`);
  }
  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw fail(400, "Choose a rating from 1 to 5 stars");
  const comment = text(body.comment, 1000);
  if (comment.length < 30) throw fail(400, "Tell other members a bit more (at least 30 characters)");
  checkPublicText(comment, "Your review", "Members talk only on the site.");

  const review = await Review.findOne({ user: user._id });
  if (!review) {
    await Review.create({ user: user._id, rating, comment, booksRead: eligibility.books.finished });
  } else {
    // A review the owners hid stays hidden until they look at it again.
    Object.assign(review, { rating, comment, booksRead: eligibility.books.finished });
    await review.save();
  }
  return myReview(user);
}

export async function deleteMyReview(user) {
  await Review.deleteOne({ user: user._id });
  return myReview(user);
}

const publicView = (r) => ({
  id: String(r._id),
  name: shortName(r.user),
  photo: ownPhoto(r.user),
  rating: r.rating,
  comment: r.comment,
  booksRead: r.booksRead,
  createdAt: r.createdAt,
  edited: Boolean(r.updatedAt && r.createdAt && r.updatedAt - r.createdAt > 60_000),
});

/** Published reviews, newest first, with the overall rating across all of them. */
export async function publicReviews(query = {}) {
  const all = await Review.find({ status: "published" }).select("rating").lean();
  const count = all.length;
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const r of all) distribution[r.rating] += 1;
  const average = count ? Math.round((all.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10 : null;

  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Number.parseInt(query.page, 10) || 1));
  const rows = await Review.find({ status: "published" })
    .sort({ createdAt: -1 })
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .populate("user", "firstName lastName profileImage");
  return {
    summary: { count, average, distribution },
    requirement: { tracks: REVIEW_REQUIREMENTS.tracks, books: requiredBooks().length },
    page,
    pages,
    reviews: rows.map(publicView),
  };
}

// ---------- Owners ----------
export async function adminReviews() {
  const rows = await Review.find({}).sort({ createdAt: -1 }).limit(500).populate("user", "firstName lastName email profileImage");
  return {
    reviews: rows.map((r) => ({
      ...publicView(r),
      email: r.user?.email || null,
      status: r.status,
      hiddenReason: r.hidden?.reason || null,
      hiddenAt: r.hidden?.at || null,
    })),
  };
}

const findReview = async (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Review not found");
  const review = await Review.findById(id);
  if (!review) throw fail(404, "Review not found");
  return review;
};

/** Hide a review that breaks the rules. A low rating on its own is not a reason. */
export async function hideReview(admin, id, body = {}) {
  const review = await findReview(id);
  const reason = text(body.reason, 500);
  if (reason.length < 5) throw fail(400, "Say which rule the review breaks");
  review.status = "hidden";
  review.hidden = { reason, by: admin._id, at: new Date() };
  await review.save();
  return adminReviews();
}

export async function showReview(admin, id) {
  const review = await findReview(id);
  review.status = "published";
  review.hidden = { reason: undefined, by: admin._id, at: new Date() };
  await review.save();
  return adminReviews();
}
