// services/mentorship.js
// Mentor hiring: applications, the owners' review queue, appointments and the decision log.
// Admins appoint mentors by hand. Appointing someone whose real-money record hasn't passed the
// standards needs an explicit override, and that mentor is shown to students as "record not
// verified". Staff the owners hired outside the site are added directly (addExistingStaff),
// without the online application. Owners may also review a record themselves (reviewRecord):
// students then see "Record reviewed by MetaTrader X", never "exchange-verified".
// No money moves here: mentors are paid by the owners outside the app.
import mongoose from "mongoose";
import MentorApplication, { HIRE_METHODS } from "../models/MentorApplication.js";
import MentorshipLog from "../models/MentorshipLog.js";
import User from "../models/User.js";
import { MENTOR_MARKETS, MENTORSHIP_RULES } from "../config/mentorshipConfig.js";
import { checkStandards, measureRecord, publicStats } from "./traderStats.js";
import { EXCHANGES, readExchangeRecord } from "./exchangeRecords.js";
import { open, seal } from "../utils/secretBox.js";
import { seatsFor } from "./mentorshipStudents.js";
import { RECORD_LABELS, mentorPhoto, recordLevel, reviewActive } from "./mentorLabels.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const OPEN = ["submitted", "interview"];
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const sameId = (a, b) => String(a) === String(b);
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
};

const log = (actor, target, action, { application, reason, override = false } = {}) =>
  MentorshipLog.create({ actor, target, action, application, reason, override, at: new Date() });

// ---------- Text students will see ----------
// Mentors keep contact with students on the site (program rules), so profile text can't carry
// links, emails, phone numbers, social handles or messaging apps.
const CONTACT_PATTERNS = [
  /https?:\/\//i,
  /\bwww\./i,
  /\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/i,
  /(^|\s)@[a-z0-9_.]{3,}/i,
  /\b(t\.me|wa\.me|whats\s?app|telegram|snapchat|discord|instagram|tiktok|facebook)\b/i,
];
const hasPhoneNumber = (s) => (s.match(/[+\d][\d\s().-]{6,}\d/g) || []).some((m) => m.replace(/\D/g, "").length >= 9);
function checkPublicText(value, label) {
  if (CONTACT_PATTERNS.some((re) => re.test(value)) || hasPhoneNumber(value)) {
    throw fail(400, `${label} can't include links, emails, phone numbers, social handles or messaging apps. Students contact mentors only on the site.`);
  }
}

// ---------- Applicant ----------
const recordView = (r) => ({
  connected: Boolean(r?.connectedAt && !r?.disconnectedAt),
  source: r?.source || null,
  keyHint: r?.keyHint || null,
  checkedAt: r?.checkedAt || null,
  stats: r?.stats || null,
  checks: r?.checks || [],
  passed: Boolean(r?.passed),
});

// Owner-reviewed figures, while they stand.
const reviewView = (r) => (reviewActive(r) ? { stats: r.stats, checked: r.checked, from: r.from, to: r.to, at: r.at } : null);

// What the applicant sees of their own application (not the owners' notes).
const applicantView = (a) => ({
  id: a._id,
  kind: a.kind || "online",
  status: a.status,
  submittedAt: a.createdAt,
  form: a.form,
  record: recordView(a.record),
  review: reviewView(a.review),
  identityVerified: Boolean(a.identity?.verified),
  decision: a.status === "rejected" ? { reason: a.decision?.reason || "", at: a.decision?.at } : null,
});

export async function myMentorship(user) {
  const application = await MentorApplication.findOne({ user: user._id, status: { $ne: "withdrawn" } }).sort({ createdAt: -1 });
  // What students see on this mentor's card (mentors edit it on their own page).
  const own = user.mentorship?.role === "mentor" ? await recordApplication(user._id) : null;
  return {
    role: user.mentorship?.role || null,
    verified: Boolean(user.mentorship?.verified),
    recordLevel: recordLevel(user.mentorship),
    rulesPending: Boolean(user.mentorship?.rulesPending),
    suspended: Boolean(user.mentorship?.suspended),
    // Business sign-ups are mentor applicants: they must connect a read-only exchange key.
    business: user.accountType === "business",
    keyRequired: user.accountType === "business",
    application: application ? applicantView(application) : null,
    rules: MENTORSHIP_RULES,
    markets: MENTOR_MARKETS,
    profile: own
      ? { tradingStyle: own.form?.tradingStyle || "", markets: own.form?.markets || [], experienceYears: own.form?.experienceYears ?? null }
      : null,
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
  checkPublicText(form.tradingStyle, "Your trading style");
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

/**
 * A mentor's own profile, shown to students on the mentor cards: trading style, markets and
 * years of experience. Staff added by the owners start with an empty profile and fill it in here.
 */
export async function updateMentorProfile(user, body = {}) {
  if (user.mentorship?.role !== "mentor") throw fail(404, "Not a mentor");
  const app = await recordApplication(user._id);
  if (!app) throw fail(404, "Mentor profile not found");
  const tradingStyle = text(body.tradingStyle, 1000);
  if (tradingStyle.length < 30) throw fail(400, "Describe your trading style in a few sentences (at least 30 characters)");
  checkPublicText(tradingStyle, "Your trading style");
  const markets = [...new Set((Array.isArray(body.markets) ? body.markets : []).filter((x) => MENTOR_MARKETS.includes(x)))];
  if (!markets.length) throw fail(400, "Choose at least one market you teach");
  const years = Number(body.experienceYears);
  if (body.experienceYears === "" || !Number.isInteger(years) || years < 0 || years > 60) throw fail(400, "Enter your years of trading experience (0–60)");

  const form = app.form?.toObject?.() || app.form || {};
  app.form = { ...form, tradingStyle, markets, experienceYears: years };
  await app.save();
  await log(user._id, user._id, "profile-updated", { application: app._id, reason: "Updated their mentor profile (trading style, markets, experience)" });
  return myMentorship(await User.findById(user._id));
}

// Staff added by the owners accept the mentorship rules themselves before students can pick them.
export async function acceptMentorRules(user, body = {}) {
  if (user.mentorship?.role !== "mentor") throw fail(404, "Not a mentor");
  if (body.acceptRules !== true) throw fail(400, "Please read and accept the mentorship rules");
  const app = await recordApplication(user._id);
  if (app) {
    app.form = { ...(app.form?.toObject?.() || app.form || {}), acceptedRules: true, rulesVersion: MENTORSHIP_RULES.version };
    await app.save();
  }
  await User.updateOne({ _id: user._id }, { $set: { "mentorship.rulesPending": false } });
  await log(user._id, user._id, "rules-accepted", { application: app?._id, reason: `Rules version ${MENTORSHIP_RULES.version}` });
  return myMentorship(await User.findById(user._id));
}

// ---------- Real-money record (read-only exchange connection) ----------
const RECHECK_GAP_MS = 10 * 60000;

// The application a record belongs to: one in review, or the appointed one for mentors.
const recordApplication = (userId, withSecret = false) => {
  const q = MentorApplication.findOne({ user: userId, status: { $in: [...OPEN, "appointed"] } }).sort({ createdAt: -1 });
  return withSecret ? q.select("+record.secret") : q;
};

// Measure, store and, for appointed mentors, update the "verified" label to match.
async function applyRecord(app, source, read, { actor, keyHint, secret, action }) {
  const stats = measureRecord(read.trades, { startEquity: read.startEquity, adjustments: read.adjustments, from: read.from, to: read.to });
  const { checks, passed } = checkStandards(stats);
  const now = new Date();
  const wasPassed = Boolean(app.record?.passed);
  app.record = {
    source,
    connectedAt: action === "record-connected" ? now : app.record?.connectedAt || now,
    disconnectedAt: undefined,
    checkedAt: now,
    keyHint: keyHint ?? app.record?.keyHint,
    stats,
    checks,
    passed,
    secret: secret === undefined ? app.record?.secret : secret,
  };
  await app.save();

  let note = `${EXCHANGES[source].label}: ${passed ? "passed" : "did not pass"} (${checks.filter((c) => c.passed).length}/${checks.length} standards)`;
  if (app.status === "appointed") {
    const mentor = await User.findById(app.user);
    if (mentor?.mentorship?.role === "mentor" && Boolean(mentor.mentorship.verified) !== passed) {
      await User.updateOne({ _id: app.user }, { $set: { "mentorship.verified": passed } });
      note += passed ? "; label changed to verified" : "; label changed to not verified, for owner review";
    }
  } else if (wasPassed && !passed) {
    note += "; previously passed";
  }
  await log(actor, app.user, action, { application: app._id, reason: note, override: false });
  return app;
}

export async function connectRecord(user, body = {}, { fetchImpl, now } = {}) {
  const app = await recordApplication(user._id);
  if (!app) throw fail(404, "Apply first, then connect your exchange account");
  if (app.record?.checkedAt && Date.now() - new Date(app.record.checkedAt).getTime() < RECHECK_GAP_MS) {
    throw fail(429, "Your record was checked a few minutes ago. Please wait 10 minutes before checking again.");
  }
  const source = String(body.exchange || "");
  const read = await readExchangeRecord(source, { apiKey: body.apiKey, apiSecret: body.apiSecret }, { fetchImpl, now });
  const key = String(body.apiKey).trim();
  const secret = seal({ apiKey: key, apiSecret: String(body.apiSecret).trim() });
  await applyRecord(app, source, read, { actor: user._id, keyHint: key.slice(-4), secret, action: "record-connected" });
  return { record: recordView(app.record), stored: Boolean(secret) };
}

// Re-read a stored connection. By the applicant (rate-limited) or by an admin.
export async function recheckRecord({ actor, userId, applicationId, isAdmin = false }, { fetchImpl, now } = {}) {
  let app;
  if (applicationId) {
    checkId(applicationId);
    app = await MentorApplication.findById(applicationId).select("+record.secret");
  } else {
    app = await recordApplication(userId, true);
  }
  if (!app) throw fail(404, "Application not found");
  if (!app.record?.connectedAt || app.record?.disconnectedAt) throw fail(409, "No exchange account is connected");
  const keys = open(app.record.secret);
  if (!keys) throw fail(409, "The connection isn't stored on the server. Connect the exchange account again to re-check.");
  if (!isAdmin && Date.now() - new Date(app.record.checkedAt).getTime() < RECHECK_GAP_MS) {
    throw fail(429, "Your record was checked a few minutes ago. Please wait 10 minutes before checking again.");
  }
  const read = await readExchangeRecord(app.record.source, keys, { fetchImpl, now });
  await applyRecord(app, app.record.source, read, { actor, action: "record-rechecked" });
  return { record: recordView(app.record) };
}

// Remove the stored key. The last measured stats stay for the owners, but the record no longer
// counts as passed, so an appointed mentor's label changes to "Record not verified".
export async function disconnectRecord(user) {
  const app = await recordApplication(user._id, true);
  if (!app?.record?.connectedAt || app.record.disconnectedAt) throw fail(404, "No exchange account is connected");
  app.record.secret = undefined;
  app.record.disconnectedAt = new Date();
  app.record.passed = false;
  await app.save();
  if (app.status === "appointed" && user.mentorship?.verified) {
    await User.updateOne({ _id: user._id }, { $set: { "mentorship.verified": false } });
  }
  await log(user._id, user._id, "record-disconnected", { application: app._id, reason: "Disconnected by the applicant" });
  return { record: recordView(app.record) };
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
    .select("username firstName lastName email country createdAt accountType")
    .lean();
  return apps.map((a) => ({
    business: users.find((u) => sameId(u._id, a.user))?.accountType === "business",
    id: a._id,
    status: a.status,
    submittedAt: a.createdAt,
    applicant: person(users.find((u) => sameId(u._id, a.user))),
    experienceYears: a.form?.experienceYears,
    markets: a.form?.markets || [],
    recordConnected: Boolean(a.record?.connectedAt),
    recordPassed: Boolean(a.record?.passed),
    recordReviewed: reviewActive(a.review),
    identityVerified: Boolean(a.identity?.verified),
    kind: a.kind || "online",
    hireMethod: a.hire?.method ? HIRE_METHODS[a.hire.method] : null,
  }));
}

export async function getApplication(id) {
  checkId(id);
  const a = await MentorApplication.findById(id);
  if (!a) throw fail(404, "Application not found");
  const user = await User.findById(a.user).select("username firstName lastName email country createdAt mentorship");
  const history = await withNames(await MentorshipLog.find({ target: a.user }).sort({ at: -1 }).limit(50).lean());
  return { application: a, applicant: person(user), mentorship: user?.mentorship || null, recordLevel: recordLevel(user?.mentorship), hireMethods: HIRE_METHODS, history };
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
  const applicant = await User.findById(a.user).select("accountType").lean();
  if (applicant?.accountType === "business" && !a.record?.connectedAt) {
    throw fail(400, "Business sign-ups must connect a read-only exchange key before they can be appointed");
  }
  const passed = Boolean(a.record?.passed);
  const reviewed = reviewActive(a.review);
  const unchecked = !passed && !reviewed;
  if (unchecked && override !== true) {
    throw fail(400, 'This applicant\'s trading record hasn\'t been verified or reviewed. Appoint with an override to label them "record not verified".');
  }
  const why = text(reason, 1000);
  if (unchecked && why.length < 10) throw fail(400, "Give a reason for appointing without a verified record");

  const now = new Date();
  await setMentor(a.user, { passed, reviewed, rulesPending: false, since: now });
  a.status = "appointed";
  a.decision = { by: admin._id, at: now, reason: why, override: unchecked };
  await a.save();
  await log(admin._id, a.user, "appoint", { application: a._id, reason: why, override: unchecked });
  return a;
}

// Make someone a mentor, keeping any earlier capacity settings.
const setMentor = (userId, { passed, reviewed, rulesPending, since }) =>
  User.updateOne(
    { _id: userId },
    {
      $set: {
        "mentorship.role": "mentor",
        "mentorship.verified": passed,
        "mentorship.reviewed": reviewed,
        "mentorship.rulesPending": rulesPending,
        "mentorship.since": since,
        "mentorship.suspended": false,
      },
    }
  );

// ---------- Staff hired outside the site ----------
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Find someone's site account by email, so the owners can add them as a mentor. */
export async function findAccount(admin, { email } = {}) {
  const raw = text(email, 200);
  if (!EMAIL.test(raw)) throw fail(400, "Enter the person's email address");
  const user =
    (await User.findOne({ email: raw.toLowerCase() }).select("username firstName lastName email country createdAt mentorship")) ||
    (await User.findOne({ email: raw }).select("username firstName lastName email country createdAt mentorship"));
  if (!user) throw fail(404, "No account uses that email. Ask them to sign up on the site first, then add them here.");
  const app = await recordApplication(user._id);
  return {
    person: person(user),
    self: sameId(user._id, admin._id),
    isMentor: user.mentorship?.role === "mentor",
    application: app ? { id: app._id, status: app.status, kind: app.kind || "online" } : null,
  };
}

/**
 * Appoint someone the owners already hired outside the site: an existing employee, or someone
 * interviewed in person or met at a seminar. No application form or online interview. The owners
 * record how they hired them and confirm their identity; students see "Record not verified"
 * until the mentor connects an exchange record or the owners review one.
 */
export async function addExistingStaff(admin, body = {}) {
  checkId(body.userId);
  if (sameId(body.userId, admin._id)) throw fail(403, "You can't appoint yourself. Ask another owner to add you.");
  const user = await User.findById(body.userId);
  if (!user) throw fail(404, "Account not found");
  if (user.mentorship?.role === "mentor") throw fail(409, "This person is already a mentor");
  if (!HIRE_METHODS[body.method]) throw fail(400, "Choose how you hired them");
  let since;
  if (body.since) {
    since = new Date(body.since);
    if (Number.isNaN(since.getTime()) || since > new Date()) throw fail(400, "The start date isn't valid");
  }
  const identityNote = text(body.identityNote, 500);
  if (identityNote.length < 10) throw fail(400, "Say how you confirmed who they are (for example: staff ID on file, met in person)");
  const note = text(body.note, 500);

  // Reuse an application they already have (keeping any connected record); otherwise start one.
  const now = new Date();
  let app = await recordApplication(user._id);
  if (!app) app = await MentorApplication.create({ user: user._id, kind: "direct", form: { acceptedRules: false } });
  app.hire = { method: body.method, since, note };
  app.identity = { verified: true, by: admin._id, at: now, note: identityNote };
  app.status = "appointed";
  const passed = Boolean(app.record?.passed);
  const reviewed = reviewActive(app.review);
  app.decision = { by: admin._id, at: now, reason: text(`Added as existing staff. ${note}`, 1000), override: false };
  await app.save();

  const rulesPending = !(app.form?.acceptedRules && app.form?.rulesVersion === MENTORSHIP_RULES.version);
  await setMentor(user._id, { passed, reviewed, rulesPending, since: now });
  const sinceText = since ? `, with the owners since ${since.toISOString().slice(0, 10)}` : "";
  await log(admin._id, user._id, "direct-appoint", {
    application: app._id,
    reason: text(`${HIRE_METHODS[body.method]}${sinceText}. Identity: ${identityNote}${note ? `. ${note}` : ""}`, 1000),
  });
  return { applicationId: app._id, recordLevel: passed ? "exchange" : reviewed ? "reviewed" : "none", rulesPending };
}

// ---------- Owner-reviewed records ----------
const num = (v, { min, max, label, optional = false, integer = false }) => {
  if (optional && (v === "" || v == null)) return undefined;
  const n = Number(v);
  if (v === "" || v == null || !Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) {
    throw fail(400, `${label} must be ${integer ? "a whole number " : ""}between ${min} and ${max}`);
  }
  return n;
};
const fmtPct = (x) => `${Math.round(x * 1000) / 10}%`;

/**
 * The owners checked the person's trading record themselves (statements, exchange history shown
 * in person) and enter the figures. Students see "Record reviewed by MetaTrader X", with what
 * was checked and when. An exchange-verified record, when there is one, still takes precedence.
 */
export async function reviewRecord(admin, id, body = {}) {
  checkId(id);
  const a = await MentorApplication.findById(id);
  if (!a) throw fail(404, "Application not found");
  if (sameId(a.user, admin._id)) throw fail(403, "You can't review your own record");
  if (!["submitted", "interview", "appointed"].includes(a.status)) throw fail(409, `This application is ${a.status}`);

  const stats = {
    winRate: num(body.winRate, { min: 0, max: 100, label: "Win rate" }) / 100,
    profitFactor: num(body.profitFactor, { min: 0, max: 100, label: "Profit factor" }),
    maxDrawdown: num(body.maxDrawdown, { min: 0, max: 100, label: "Max drawdown" }) / 100,
    trades: num(body.trades, { min: 1, max: 1000000, label: "Trades", integer: true }),
    months: num(body.months, { min: 1, max: 240, label: "Months", integer: true }),
  };
  const size = num(body.positionSize, { min: 0, max: 100, label: "Average position", optional: true });
  if (size !== undefined) stats.positionSize = size / 100;
  const from = new Date(body.from);
  const to = new Date(body.to);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || from >= to || to > new Date()) {
    throw fail(400, "Give the period you checked: a start date before the end date, not in the future");
  }
  const checked = text(body.checked, 500);
  if (checked.length < 15) throw fail(400, "Say what you checked (for example: Binance account statements shown in person)");

  a.review = { stats, checked, from, to, by: admin._id, at: new Date(), removedAt: undefined, removedReason: undefined };
  await a.save();
  if (a.status === "appointed") await User.updateOne({ _id: a.user, "mentorship.role": "mentor" }, { $set: { "mentorship.reviewed": true } });
  const day = (d) => d.toISOString().slice(0, 10);
  await log(admin._id, a.user, "record-reviewed", {
    application: a._id,
    reason: text(
      `${checked} (${day(from)} to ${day(to)}): win rate ${fmtPct(stats.winRate)}, profit factor ${stats.profitFactor}, max drawdown ${fmtPct(stats.maxDrawdown)}, ${stats.trades} trades over ${stats.months} months`,
      1000
    ),
  });
  return a;
}

export async function removeReview(admin, id, { reason } = {}) {
  checkId(id);
  const a = await MentorApplication.findById(id);
  if (!a) throw fail(404, "Application not found");
  if (sameId(a.user, admin._id)) throw fail(403, "You can't change your own record");
  if (!reviewActive(a.review)) throw fail(409, "There's no owner review to remove");
  const why = text(reason, 1000);
  if (why.length < 10) throw fail(400, "Give a reason");
  a.review.removedAt = new Date();
  a.review.removedReason = why;
  await a.save();
  await User.updateOne({ _id: a.user }, { $set: { "mentorship.reviewed": false } });
  await log(admin._id, a.user, "review-removed", { application: a._id, reason: why });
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

export const decisionLog = async ({ limit = 100 } = {}) =>
  withNames(await MentorshipLog.find({}).sort({ at: -1 }).limit(Math.min(500, Number(limit) || 100)).lean());

// Adds actorName / targetName to log entries, for the owners' screens.
async function withNames(entries) {
  const ids = [...new Set(entries.flatMap((e) => [String(e.actor), String(e.target)]))];
  const people = await User.find({ _id: { $in: ids } }).select("firstName lastName username").lean();
  const name = (id) => {
    const u = people.find((p) => sameId(p._id, id));
    return u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown user";
  };
  return entries.map((e) => ({ ...e, actorName: name(e.actor), targetName: name(e.target) }));
}

// ---------- Mentor directory (signed-in users) ----------
// Ratios only: no balances, amounts or contact details.
export async function listMentors() {
  const mentors = await User.find({ "mentorship.role": "mentor", "mentorship.suspended": { $ne: true }, "mentorship.rulesPending": { $ne: true } })
    .select("firstName lastName mentorship profileImage")
    .lean();
  const apps = await MentorApplication.find({ user: { $in: mentors.map((x) => x._id) }, status: "appointed" }).lean();
  const taken = await seatsFor(mentors.map((x) => x._id));
  return mentors.map((x) => {
    const app = apps.find((a) => sameId(a.user, x._id));
    const places = Math.max(0, (x.mentorship.capacity || 5) - (taken[String(x._id)] || 0));
    const level = recordLevel(x.mentorship);
    const review = level === "reviewed" ? reviewView(app?.review) : null;
    return {
      openPlaces: x.mentorship.accepting === false ? 0 : places,
      accepting: x.mentorship.accepting !== false && places > 0,
      id: x._id,
      name: `${x.firstName || ""} ${(x.lastName || "").slice(0, 1)}.`.trim(),
      // No start date: how long someone has mentored here says nothing about how good they are.
      photo: mentorPhoto(x),
      recordLevel: level,
      recordVerified: level === "exchange",
      label: RECORD_LABELS[level],
      identityVerified: true, // owners check identity before appointing anyone
      markets: app?.form?.markets || [],
      experienceYears: app?.form?.experienceYears ?? null,
      tradingStyle: app?.form?.tradingStyle || null,
      stats: level === "exchange" ? publicStats(app?.record?.stats) : review?.stats || null,
      review: review && { checked: review.checked, from: review.from, to: review.to, at: review.at },
    };
  });
}
