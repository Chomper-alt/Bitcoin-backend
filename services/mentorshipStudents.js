// services/mentorshipStudents.js
// The student side of mentorship:
//   1. An eligible member chooses a mentor, a plan length and the times they're free.
//   2. The mentor accepts (or declines with a reason) and proposes a weekly study plan that
//      fits those times: trade classes and live sessions, plus a course outline.
//   3. The student agrees to the plan (or asks for changes), then pays the plan in Bitcoin.
//   4. Once paid, the plan is active for its length. Paying again extends it.
// Every step is logged for the owners. No money moves between students and mentors.
import mongoose from "mongoose";
import MentorshipEnrolment, { OPEN_ENROLMENT } from "../models/MentorshipEnrolment.js";
import MentorshipLog from "../models/MentorshipLog.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import User from "../models/User.js";
import { mentorPhoto, recordLevel } from "./mentorLabels.js";
import { BOOKS, TRACKS } from "../academy/catalog.js";
import { readingState } from "./academyReading.js";
import { practiceSummary } from "./practiceTrading.js";
import { academySettings } from "../config/academyConfig.js";
import { MENTORSHIP_PLANS, MENTORSHIP_RULES, STUDENT_REQUIREMENTS, STUDENT_TERMS } from "../config/mentorshipConfig.js";
import { canCheckout, createInvoice, currentInvoice, onInvoicePaid } from "./academyPayments.js";
import { discounted, referralDiscount, withDiscount } from "./referrals.js";
import { familyEligibility, familyMembersFor, familyMentorshipDiscount, hostedFamily } from "./family.js";

const DAY = 86400000;
const LAPSE_DAYS = 30;
const fail = (status, message) => Object.assign(new Error(message), { status });
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const sameId = (a, b) => String(a) === String(b);
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
};
const log = (actor, target, action, { enrolment, reason } = {}) =>
  MentorshipLog.create({ actor, target, action, enrolment, reason, at: new Date() });

// ---------- Eligibility ----------
export const requiredBooks = () => {
  const tracks = TRACKS.slice(0, STUDENT_REQUIREMENTS.tracks).map((t) => t.id);
  return BOOKS.filter((b) => b.published && tracks.includes(b.track));
};

export async function eligibility(user) {
  const books = requiredBooks();
  const { progress } = await readingState(user._id, { allOpen: true });
  const finished = books.filter((b) => (progress[b.id] || []).length >= b.chapters.length);
  const missing = books.filter((b) => !finished.includes(b));
  const practice = await practiceSummary(user._id);
  const booksDone = missing.length === 0;
  const tradesDone = practice.trades >= STUDENT_REQUIREMENTS.practiceTrades;
  const admin = user.role === "admin";
  return {
    eligible: (booksDone && tradesDone) || admin,
    adminBypass: admin && !(booksDone && tradesDone),
    books: {
      tracks: STUDENT_REQUIREMENTS.tracks,
      required: books.length,
      finished: finished.length,
      next: missing.slice(0, 5).map((b) => ({ id: b.id, number: b.number, title: b.title })),
      done: booksDone,
    },
    practice: { required: STUDENT_REQUIREMENTS.practiceTrades, done: tradesDone, trades: practice.trades, winRate: practice.winRate },
  };
}

// ---------- Times ----------
const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;
const minutes = (hhmm) => {
  const m = TIME.exec(hhmm || "");
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};

export function cleanAvailability(a = {}) {
  const timezone = text(a.timezone, 64);
  if (!timezone) throw fail(400, "Choose your time zone");
  try {
    new Intl.DateTimeFormat("en", { timeZone: timezone });
  } catch {
    throw fail(400, "Unknown time zone");
  }
  const slots = (Array.isArray(a.slots) ? a.slots : []).slice(0, 21).map((s) => ({ day: Number(s.day), from: String(s.from || ""), to: String(s.to || "") }));
  if (!slots.length) throw fail(400, "Add at least one time you're free");
  for (const s of slots) {
    const from = minutes(s.from);
    const to = minutes(s.to);
    if (!Number.isInteger(s.day) || s.day < 0 || s.day > 6 || from == null || to == null || to - from < 30) {
      throw fail(400, "Each free time needs a day, and a start and end at least 30 minutes apart");
    }
  }
  return { timezone, slots };
}

// Sessions must fit inside the times the student said they're free.
export function cleanPlan(body, availability) {
  const sessions = (Array.isArray(body.sessions) ? body.sessions : []).slice(0, 14).map((s) => ({
    day: Number(s.day),
    start: String(s.start || ""),
    minutes: Number(s.minutes),
    kind: s.kind === "live" ? "live" : "class",
    topic: text(s.topic, 200),
  }));
  if (!sessions.length) throw fail(400, "Add at least one session to the plan");
  for (const s of sessions) {
    const start = minutes(s.start);
    if (start == null || !Number.isInteger(s.day) || s.day < 0 || s.day > 6) throw fail(400, "Each session needs a day and a start time");
    if (!Number.isFinite(s.minutes) || s.minutes < 30 || s.minutes > 240) throw fail(400, "Sessions last between 30 minutes and 4 hours");
    const fits = availability.slots.some((slot) => slot.day === s.day && start >= minutes(slot.from) && start + s.minutes <= minutes(slot.to));
    if (!fits) throw fail(400, "Every session must fit inside a time the student is free");
  }
  const outline = (Array.isArray(body.outline) ? body.outline : [])
    .slice(0, 30)
    .map((o) => ({ title: text(o.title, 200), detail: text(o.detail, 1000), bookId: BOOKS.some((b) => b.id === o.bookId) ? o.bookId : undefined }))
    .filter((o) => o.title);
  if (!outline.length) throw fail(400, "Add a course outline with at least one topic");
  return { sessions, outline, note: text(body.note, 1000) };
}

// ---------- Views ----------
const personName = (u) => (u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown");
const activeNow = (e, now = new Date()) =>
  e.status === "active" && e.endsAt && new Date(e.endsAt) > now && e.paidChain === academySettings().chain;

function enrolmentView(e, { student, mentor, forMentor = false } = {}) {
  return {
    id: e._id,
    status: e.status,
    active: activeNow(e),
    planId: e.planId,
    planLabel: MENTORSHIP_PLANS[e.planId]?.label || e.planId,
    // Mentors are paid by the owners off the site and don't see what students pay.
    priceUsd: forMentor ? undefined : MENTORSHIP_PLANS[e.planId]?.priceUsd,
    availability: e.availability,
    studentNote: e.studentNote,
    plan: e.plan,
    changeRequest: e.changeRequest?.at ? e.changeRequest : null,
    agreedAt: e.agreedAt,
    declineReason: e.declineReason,
    endedReason: e.endedReason,
    startsAt: e.startsAt,
    endsAt: e.endsAt,
    createdAt: e.createdAt,
    // Students see their mentor's first name and last initial; mentors see their student's name.
    mentor: mentor && { id: mentor._id, name: `${mentor.firstName || ""} ${(mentor.lastName || "").slice(0, 1)}.`.trim(), verified: Boolean(mentor.mentorship?.verified), recordLevel: recordLevel(mentor.mentorship), photo: mentorPhoto(mentor) },
    student: forMentor && student ? { id: student._id, name: personName(student) } : undefined,
    // A family shares one mentor place; mentors see it in the Family group of their panel.
    group: e.family ? "family" : "single",
  };
}

// The host's referral discount plus, for a paid Premium family, 5% off mentorship plans.
// Family members' referrals never count towards it.
async function mentorshipDiscount(user) {
  const referral = await referralDiscount(user);
  const family = await familyMentorshipDiscount(user._id);
  return { pct: referral.pct + family, referralPct: referral.pct, familyPct: family };
}

// A paid invoice whose activation didn't finish (for example the server stopped) is applied
// the next time the enrolment is loaded.
async function reconcile(e) {
  if (!["awaiting-payment", "active"].includes(e.status)) return e;
  const paid = await AcademyInvoice.find({ enrolment: e._id, status: "paid" }).select("_id").lean();
  const applied = new Set((e.invoices || []).map(String));
  for (const inv of paid) {
    if (!applied.has(String(inv._id))) await activate(await AcademyInvoice.findById(inv._id));
  }
  const fresh = paid.length ? await MentorshipEnrolment.findById(e._id) : e;
  // Unrenewed for 30 days after the paid time ran out: the mentorship ends and frees the place.
  if (fresh.status === "active" && fresh.endsAt && new Date(fresh.endsAt).getTime() + LAPSE_DAYS * DAY < Date.now()) {
    fresh.status = "ended";
    fresh.endedReason = "The paid time ran out and wasn't renewed.";
    await fresh.save();
    await log(fresh.student, fresh.student, "enrolment-ended", { enrolment: fresh._id, reason: fresh.endedReason });
  }
  return fresh;
}

// ---------- Paid ----------
async function activate(invoice) {
  const e = await MentorshipEnrolment.findById(invoice.enrolment);
  if (!e || (e.invoices || []).some((id) => sameId(id, invoice._id))) return; // gone, or already applied
  const plan = MENTORSHIP_PLANS[invoice.plan];
  const now = new Date();
  const from = e.status === "active" && e.endsAt && e.endsAt > now ? e.endsAt : now; // renewals extend
  const update = {
    $set: { status: "active", paidChain: invoice.chain, endsAt: new Date(from.getTime() + plan.days * DAY), ...(e.startsAt && e.status === "active" ? {} : { startsAt: now }) },
    $push: { invoices: invoice._id },
  };
  const done = await MentorshipEnrolment.findOneAndUpdate({ _id: e._id, invoices: { $ne: invoice._id }, status: { $in: ["awaiting-payment", "active"] } }, update, { new: true });
  if (done) await log(e.student, e.student, "enrolment-paid", { enrolment: e._id, reason: `${plan.label} paid (receipt ${invoice.receiptNumber || invoice._id})` });
}
onInvoicePaid("mentorship", activate);

// ---------- Student ----------
async function currentEnrolment(userId) {
  const e = await MentorshipEnrolment.findOne({ student: userId, status: { $in: OPEN_ENROLMENT } }).sort({ createdAt: -1 });
  return e ? reconcile(e) : null;
}

export async function studentHome(user) {
  const e = (await currentEnrolment(user._id)) || (await MentorshipEnrolment.findOne({ student: user._id }).sort({ updatedAt: -1 }));
  const mentor = e ? await User.findById(e.mentor).select("firstName lastName mentorship profileImage") : null;
  const discount = await mentorshipDiscount(user);
  const family = await hostedFamily(user._id);
  const own = await eligibility(user);
  const fam = family ? await familyEligibility(family) : null;
  return {
    // A family qualifies when any one of its people meets the requirements.
    eligibility: fam ? { ...own, eligible: own.eligible || fam.eligible, family: { eligible: fam.eligible, people: fam.people.map((p) => ({ username: p.username, eligible: p.eligible })) } } : own,
    family: family ? { id: family._id, tier: family.tier, discountPct: discount.familyPct } : null,
    enrolment: e ? enrolmentView(e, { mentor }) : null,
    invoice: e && ["awaiting-payment", "active"].includes(e.status) ? await currentInvoice(user._id, { product: "mentorship", enrolment: e._id }) : null,
    referralDiscount: discount.referralPct,
    discountPct: discount.pct,
    plans: withDiscount(Object.values(MENTORSHIP_PLANS), discount.pct),
    payments: { open: canCheckout(user), testMode: academySettings().testMode },
    terms: STUDENT_TERMS,
    rules: MENTORSHIP_RULES,
    requirements: STUDENT_REQUIREMENTS,
  };
}

async function mentorWithSeat(mentorId) {
  checkId(mentorId);
  const mentor = await User.findById(mentorId);
  const m = mentor?.mentorship;
  if (m?.role !== "mentor" || m.suspended || m.rulesPending) throw fail(404, "Mentor not found");
  if (m.accepting === false) throw fail(409, "This mentor isn't taking new students right now");
  const taken = await MentorshipEnrolment.countDocuments({ mentor: mentorId, status: { $in: OPEN_ENROLMENT } });
  if (taken >= (m.capacity || 5)) throw fail(409, "This mentor's student places are full");
  return mentor;
}

export async function requestMentor(user, body = {}) {
  if (user.mentorship?.role === "mentor") throw fail(409, "Mentors can't join as students");
  const family = await hostedFamily(user._id);
  const elig = family ? await familyEligibility(family) : await eligibility(user);
  if (!elig.eligible) throw fail(403, family ? "Someone in your family needs to finish the student requirements first" : "Finish the student requirements first");
  if (await MentorshipEnrolment.exists({ student: user._id, status: { $in: OPEN_ENROLMENT } })) {
    throw fail(409, "You already have a mentorship in progress");
  }
  if (sameId(body.mentorId, user._id)) throw fail(400, "You can't mentor yourself");
  if (!MENTORSHIP_PLANS[body.planId]) throw fail(400, "Choose a plan length");
  if (body.acceptRules !== true) throw fail(400, "Please read and accept the mentorship rules");
  const mentor = await mentorWithSeat(body.mentorId);
  const availability = cleanAvailability(body.availability);

  const e = await MentorshipEnrolment.create({
    student: user._id,
    mentor: mentor._id,
    ...(family ? { family: family._id } : {}),
    planId: body.planId,
    availability,
    studentNote: text(body.note, 1000),
    rulesVersion: MENTORSHIP_RULES.version,
  });
  await log(user._id, mentor._id, "student-request", { enrolment: e._id, reason: `${personName(user)} asked to study with ${personName(mentor)}` });
  return enrolmentView(e, { mentor });
}

async function ownEnrolment(user, id, role) {
  checkId(id);
  const e = await MentorshipEnrolment.findById(id);
  if (!e || !sameId(role === "mentor" ? e.mentor : e.student, user._id)) throw fail(404, "Not found");
  return e;
}

export async function agreePlan(user, id) {
  const e = await ownEnrolment(user, id, "student");
  if (e.status !== "proposed") throw fail(409, "There's no plan waiting for you to agree");
  e.status = "awaiting-payment";
  e.agreedAt = new Date();
  e.changeRequest = undefined;
  await e.save();
  await log(user._id, e.mentor, "plan-agreed", { enrolment: e._id, reason: `Plan version ${e.plan.version} agreed` });
  return enrolmentView(e);
}

export async function requestChanges(user, id, body = {}) {
  const e = await ownEnrolment(user, id, "student");
  if (e.status !== "proposed") throw fail(409, "There's no plan to change");
  const note = text(body.note, 1000);
  if (note.length < 5) throw fail(400, "Tell your mentor what to change");
  if (body.availability) e.availability = cleanAvailability(body.availability);
  e.status = "planning";
  e.changeRequest = { note, at: new Date() };
  await e.save();
  await log(user._id, e.mentor, "plan-changes", { enrolment: e._id, reason: note });
  return enrolmentView(e);
}

export async function payInvoice(user, id, body = {}) {
  const e = await ownEnrolment(user, id, "student");
  if (!["awaiting-payment", "active"].includes(e.status)) throw fail(409, "Agree a plan with your mentor before paying");
  const planId = body.planId && MENTORSHIP_PLANS[body.planId] ? body.planId : e.planId;
  if (planId !== e.planId && e.status === "awaiting-payment") {
    e.planId = planId;
    await e.save();
  }
  const discount = await mentorshipDiscount(user);
  const plan = MENTORSHIP_PLANS[planId];
  const custom = discount.familyPct
    ? { id: planId, label: plan.label, priceUsd: discounted(plan.priceUsd, discount.pct), listPriceUsd: plan.priceUsd, discountPct: discount.pct }
    : null;
  return createInvoice(user, planId, { acceptTerms: body.acceptTerms === true, product: "mentorship", enrolment: e._id, custom });
}

export async function cancelRequest(user, id) {
  const e = await ownEnrolment(user, id, "student");
  if (!["requested", "planning", "proposed", "awaiting-payment"].includes(e.status)) throw fail(409, "This mentorship can't be cancelled here. Contact support.");
  e.status = "cancelled";
  await e.save();
  await log(user._id, e.mentor, "enrolment-cancelled", { enrolment: e._id, reason: "Cancelled by the student before paying" });
  return enrolmentView(e);
}

// ---------- Mentor ----------
async function studentDetails(e) {
  const [student, practice] = await Promise.all([
    User.findById(e.student).select("firstName lastName username"),
    practiceSummary(e.student),
  ]);
  return { student, practice };
}

export async function teachingHome(user) {
  if (user.mentorship?.role !== "mentor") throw fail(403, "Mentors only");
  const found = await MentorshipEnrolment.find({ mentor: user._id, status: { $in: [...OPEN_ENROLMENT, "ended"] } }).sort({ createdAt: -1 }).limit(100);
  const list = await Promise.all(found.map((e) => (["awaiting-payment", "active"].includes(e.status) ? reconcile(e) : e)));
  const students = await User.find({ _id: { $in: list.map((e) => e.student) } }).select("firstName lastName username").lean();
  return {
    settings: { accepting: user.mentorship.accepting !== false, capacity: user.mentorship.capacity || 5, suspended: Boolean(user.mentorship.suspended) },
    seatsTaken: list.filter((e) => OPEN_ENROLMENT.includes(e.status)).length,
    enrolments: await Promise.all(
      list.map(async (e) => ({
        ...enrolmentView(e, { student: students.find((s) => sameId(s._id, e.student)), forMentor: true }),
        ...(e.family ? { familyMembers: await familyMembersFor(e) } : {}),
      }))
    ),
  };
}

export async function teachingEnrolment(user, id) {
  const e = await reconcile(await ownEnrolment(user, id, "mentor"));
  const { student, practice } = await studentDetails(e);
  const elig = await eligibility({ _id: e.student, role: "user" });
  const members = e.family ? await familyMembersFor(e) : [];
  const memberPractice = await Promise.all(members.map(async (m) => ({ ...m, practice: await practiceSummary(m.id) })));
  return { enrolment: enrolmentView(e, { student, forMentor: true }), practice, books: elig.books, familyMembers: memberPractice };
}

export async function mentorSettings(user, body = {}) {
  if (user.mentorship?.role !== "mentor") throw fail(403, "Mentors only");
  const capacity = Math.round(Number(body.capacity));
  const set = {};
  if (typeof body.accepting === "boolean") set["mentorship.accepting"] = body.accepting;
  if (body.capacity !== undefined) {
    if (!Number.isFinite(capacity) || capacity < 1 || capacity > 30) throw fail(400, "Student places must be between 1 and 30");
    set["mentorship.capacity"] = capacity;
  }
  await User.updateOne({ _id: user._id }, { $set: set });
  return { ok: true };
}

export async function acceptStudent(user, id) {
  const e = await ownEnrolment(user, id, "mentor");
  if (user.mentorship?.suspended) throw fail(403, "Your mentor role is suspended");
  if (e.status !== "requested") throw fail(409, "This request has already been answered");
  e.status = "planning";
  await e.save();
  await log(user._id, e.student, "student-accepted", { enrolment: e._id });
  return enrolmentView(e);
}

export async function declineStudent(user, id, body = {}) {
  const e = await ownEnrolment(user, id, "mentor");
  if (e.status !== "requested") throw fail(409, "This request has already been answered");
  const reason = text(body.reason, 1000);
  if (reason.length < 10) throw fail(400, "Give the student a reason");
  e.status = "declined";
  e.declineReason = reason;
  await e.save();
  await log(user._id, e.student, "student-declined", { enrolment: e._id, reason });
  return enrolmentView(e);
}

export async function proposePlan(user, id, body = {}) {
  const e = await ownEnrolment(user, id, "mentor");
  if (user.mentorship?.suspended) throw fail(403, "Your mentor role is suspended");
  if (!["planning", "proposed"].includes(e.status)) throw fail(409, "The plan can only be changed before it's agreed");
  const plan = cleanPlan(body, e.availability);
  e.plan = { ...plan, proposedAt: new Date(), version: (e.plan?.version || 0) + 1 };
  e.status = "proposed";
  await e.save();
  await log(user._id, e.student, "plan-proposed", { enrolment: e._id, reason: `${plan.sessions.length} sessions a week, ${plan.outline.length} outline topics` });
  return enrolmentView(e);
}

// ---------- Owners ----------
export async function adminEnrolments({ status } = {}) {
  const list = await MentorshipEnrolment.find(status ? { status: String(status) } : {}).sort({ updatedAt: -1 }).limit(200).lean();
  const ids = list.flatMap((e) => [e.student, e.mentor]);
  const people = await User.find({ _id: { $in: ids } }).select("firstName lastName username email").lean();
  const who = (id) => {
    const u = people.find((p) => sameId(p._id, id));
    return u ? { id: u._id, name: personName(u), email: u.email } : null;
  };
  return list.map((e) => ({
    id: e._id,
    status: e.status,
    active: activeNow(e),
    planLabel: MENTORSHIP_PLANS[e.planId]?.label || e.planId,
    student: who(e.student),
    mentor: who(e.mentor),
    sessions: e.plan?.sessions?.length || 0,
    startsAt: e.startsAt,
    endsAt: e.endsAt,
    updatedAt: e.updatedAt,
  }));
}

export async function adminEndEnrolment(admin, id, body = {}) {
  checkId(id);
  const e = await MentorshipEnrolment.findById(id);
  if (!e) throw fail(404, "Not found");
  if (!OPEN_ENROLMENT.includes(e.status)) throw fail(409, `This mentorship is already ${e.status}`);
  const reason = text(body.reason, 1000);
  if (reason.length < 10) throw fail(400, "Give a reason");
  e.status = "ended";
  e.endedReason = reason;
  await e.save();
  await log(admin._id, e.student, "enrolment-ended", { enrolment: e._id, reason });
  return { ok: true };
}

/** Mentors' directory entries get their open places (used by the student's mentor choice). */
export async function seatsFor(mentorIds) {
  const counts = await MentorshipEnrolment.aggregate([
    { $match: { mentor: { $in: mentorIds.map((id) => new mongoose.Types.ObjectId(String(id))) }, status: { $in: OPEN_ENROLMENT } } },
    { $group: { _id: "$mentor", n: { $sum: 1 } } },
  ]);
  return Object.fromEntries(counts.map((c) => [String(c._id), c.n]));
}
