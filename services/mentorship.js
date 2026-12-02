// services/mentorship.js
// Mentor hiring: applications, the owners' review queue, appointments and the decision log.
// Admins appoint mentors by hand. Appointing someone whose real-money record hasn't passed the
// standards needs an explicit override, and that mentor is shown to students as "record not
// verified". No money moves here: mentors are paid by the owners outside the app.
import mongoose from "mongoose";
import MentorApplication from "../models/MentorApplication.js";
import MentorshipLog from "../models/MentorshipLog.js";
import User from "../models/User.js";
import { MENTOR_MARKETS, MENTORSHIP_RULES } from "../config/mentorshipConfig.js";
import { publicStats } from "./traderStats.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const OPEN = ["submitted", "interview"];
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const sameId = (a, b) => String(a) === String(b);
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
};

const log = (actor, target, action, { application, reason, override = false } = {}) =>
  MentorshipLog.create({ actor, target, action, application, reason, override, at: new Date() });

// ---------- Applicant ----------
// What the applicant sees of their own application (not the owners' notes).
const applicantView = (a) => ({
  id: a._id,
  status: a.status,
  submittedAt: a.createdAt,
  form: a.form,
  record: {
    connected: Boolean(a.record?.connectedAt),
    source: a.record?.source || null,
    checks: a.record?.checks || [],
    passed: Boolean(a.record?.passed),
  },
  identityVerified: Boolean(a.identity?.verified),
  decision: a.status === "rejected" ? { reason: a.decision?.reason || "", at: a.decision?.at } : null,
});

export async function myMentorship(user) {
  const application = await MentorApplication.findOne({ user: user._id, status: { $ne: "withdrawn" } }).sort({ createdAt: -1 });
  return {
    role: user.mentorship?.role || null,
    verified: Boolean(user.mentorship?.verified),
    suspended: Boolean(user.mentorship?.suspended),
    application: application ? applicantView(application) : null,
    rules: MENTORSHIP_RULES,
    markets: MENTOR_MARKETS,
  };
}

export async function submitApplication(user, body = {}) {
  if (user.mentorship?.role === "mentor") throw fail(409, "You're already a mentor");
  const open = await MentorApplication.findOne({ user: user._id, status: { $in: OPEN } });
  if (open) throw fail(409, "You already have an application in review");
  if (body.acceptRules !== true) throw fail(400, "Please read and accept the mentorship rules");

  const years = Number(body.experienceYears);
  const markets = Array.isArray(body.markets) ? body.markets.filter((x) => MENTOR_MARKETS.includes(x)) : [];
  const form = {
    experienceYears: body.experienceYears !== "" && Number.isFinite(years) ? Math.max(0, Math.min(60, Math.floor(years))) : NaN,
    markets: [...new Set(markets)],
    tradingStyle: text(body.tradingStyle, 1500),
    teachingExperience: text(body.teachingExperience, 1500),
    statement: text(body.statement, 3000),
    availability: text(body.availability, 500),
    acceptedRules: true,
    rulesVersion: MENTORSHIP_RULES.version,
  };
  if (!Number.isFinite(form.experienceYears)) throw fail(400, "Please enter your years of trading experience");
  if (!form.markets.length) throw fail(400, "Please choose at least one market you trade");
  if (form.tradingStyle.length < 30) throw fail(400, "Please describe your trading style in a few sentences");
  if (form.statement.length < 80) throw fail(400, "Please tell us in a few sentences why you want to mentor");

  const app = await MentorApplication.create({ user: user._id, form });
  return applicantView(app);
}

export async function withdrawApplication(user) {
  const app = await MentorApplication.findOne({ user: user._id, status: { $in: OPEN } });
  if (!app) throw fail(404, "No application in review");
  app.status = "withdrawn";
  await app.save();
  return applicantView(app);
}

// ---------- Owners' review queue (admin only) ----------
const person = (u) =>
  u && {
    id: u._id,
    username: u.username,
    name: `${u.firstName || ""} ${u.lastName || ""}`.trim(),
    email: u.email,
    country: u.country?.name,
    joinedAt: u.createdAt,
  };

export async function listApplications({ status } = {}) {
  const q = status ? { status: String(status) } : { status: { $in: OPEN } };
  const apps = await MentorApplication.find(q).sort({ createdAt: 1 }).limit(200).lean();
  const users = await User.find({ _id: { $in: apps.map((a) => a.user) } })
    .select("username firstName lastName email country createdAt")
    .lean();
  return apps.map((a) => ({
    id: a._id,
    status: a.status,
    submittedAt: a.createdAt,
    applicant: person(users.find((u) => sameId(u._id, a.user))),
    experienceYears: a.form?.experienceYears,
    markets: a.form?.markets || [],
    recordConnected: Boolean(a.record?.connectedAt),
    recordPassed: Boolean(a.record?.passed),
    identityVerified: Boolean(a.identity?.verified),
  }));
}

export async function getApplication(id) {
  checkId(id);
  const a = await MentorApplication.findById(id);
  if (!a) throw fail(404, "Application not found");
  const user = await User.findById(a.user).select("username firstName lastName email country createdAt mentorship");
  const history = await MentorshipLog.find({ target: a.user }).sort({ at: -1 }).limit(50).lean();
  return { application: a, applicant: person(user), mentorship: user?.mentorship || null, history };
}

async function openApplication(id, admin) {
  checkId(id);
  const a = await MentorApplication.findById(id);
  if (!a) throw fail(404, "Application not found");
  if (!OPEN.includes(a.status)) throw fail(409, `This application is already ${a.status}`);
  if (sameId(a.user, admin._id)) throw fail(403, "You can't decide your own application");
  return a;
}

export async function markInterview(admin, id, { reason } = {}) {
  const a = await openApplication(id, admin);
  a.status = "interview";
  await a.save();
  await log(admin._id, a.user, "interview", { application: a._id, reason: text(reason, 1000) });
  return a;
}

// Owners check identity themselves (for example on the interview call). No documents are stored.
export async function verifyIdentity(admin, id, { note } = {}) {
  const a = await openApplication(id, admin);
  a.identity = { verified: true, by: admin._id, at: new Date(), note: text(note, 500) };
  await a.save();
  await log(admin._id, a.user, "identity-verified", { application: a._id, reason: text(note, 500) });
  return a;
}

/**
 * Appoint the applicant as a mentor. Identity must be verified. If the real-money record
 * hasn't passed, `override: true` and a reason are required, and the mentor is labelled
 * "record not verified" for students.
 */
export async function appoint(admin, id, { reason, override } = {}) {
  const a = await openApplication(id, admin);
  if (!a.identity?.verified) throw fail(400, "Verify the applicant's identity before appointing them");
  const passed = Boolean(a.record?.passed);
  if (!passed && override !== true) {
    throw fail(400, 'This applicant\'s trading record hasn\'t passed the standards. Appoint with an override to label them "record not verified".');
  }
  const why = text(reason, 1000);
  if (!passed && why.length < 10) throw fail(400, "Give a reason for appointing without a verified record");

  const now = new Date();
  await User.updateOne({ _id: a.user }, { $set: { mentorship: { role: "mentor", verified: passed, since: now, suspended: false } } });
  a.status = "appointed";
  a.decision = { by: admin._id, at: now, reason: why, override: !passed };
  await a.save();
  await log(admin._id, a.user, "appoint", { application: a._id, reason: why, override: !passed });
  return a;
}

export async function reject(admin, id, { reason } = {}) {
  const a = await openApplication(id, admin);
  const why = text(reason, 1000);
  if (why.length < 10) throw fail(400, "Give the applicant a reason");
  a.status = "rejected";
  a.decision = { by: admin._id, at: new Date(), reason: why, override: false };
  await a.save();
  await log(admin._id, a.user, "reject", { application: a._id, reason: why });
  return a;
}

// Suspend, reinstate or remove an appointed mentor. A reason is always recorded.
export async function changeMentor(admin, userId, action, { reason } = {}) {
  checkId(userId);
  if (!["suspend", "reinstate", "remove"].includes(action)) throw fail(400, "Unknown action");
  if (sameId(userId, admin._id)) throw fail(403, "You can't change your own mentor role");
  const why = text(reason, 1000);
  if (why.length < 10) throw fail(400, "Give a reason");
  const user = await User.findById(userId);
  if (user?.mentorship?.role !== "mentor") throw fail(404, "Mentor not found");
  const set =
    action === "remove"
      ? { "mentorship.role": null, "mentorship.suspended": false }
      : { "mentorship.suspended": action === "suspend" };
  await User.updateOne({ _id: userId }, { $set: set });
  await log(admin._id, userId, action, { reason: why });
  return { ok: true };
}

export const decisionLog = ({ limit = 100 } = {}) =>
  MentorshipLog.find({}).sort({ at: -1 }).limit(Math.min(500, Number(limit) || 100)).lean();

// ---------- Mentor directory (signed-in users) ----------
// Ratios only: no balances, amounts or contact details.
export async function listMentors() {
  const mentors = await User.find({ "mentorship.role": "mentor", "mentorship.suspended": { $ne: true } })
    .select("firstName lastName mentorship")
    .lean();
  const apps = await MentorApplication.find({ user: { $in: mentors.map((x) => x._id) }, status: "appointed" }).lean();
  return mentors.map((x) => {
    const app = apps.find((a) => sameId(a.user, x._id));
    return {
      id: x._id,
      name: `${x.firstName || ""} ${(x.lastName || "").slice(0, 1)}.`.trim(),
      since: x.mentorship.since,
      recordVerified: Boolean(x.mentorship.verified),
      label: x.mentorship.verified ? "Verified real-money record" : "Record not verified",
      markets: app?.form?.markets || [],
      experienceYears: app?.form?.experienceYears ?? null,
      stats: x.mentorship.verified ? publicStats(app?.record?.stats) : null,
    };
  });
}
