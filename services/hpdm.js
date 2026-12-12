// services/hpdm.js
// High Profile Dedicated Mentorship (see config/hpdmConfig.js for the steps).
// Every step is logged for the owners. Students pay only through the site's Bitcoin
// invoices; mentors are paid by the owners off the site and never see any price.
import mongoose from "mongoose";
import HpdmProgram, { OPEN_HPDM } from "../models/HpdmProgram.js";
import MentorshipEnrolment, { OPEN_ENROLMENT } from "../models/MentorshipEnrolment.js";
import MentorshipLog from "../models/MentorshipLog.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import User from "../models/User.js";
import { academySettings } from "../config/academyConfig.js";
import { HPDM, HPDM_CONTRACT, HPDM_FORM, HPDM_TERMS } from "../config/hpdmConfig.js";
import { MENTORSHIP_RULES } from "../config/mentorshipConfig.js";
import { canCheckout, createInvoice, currentInvoice, onInvoicePaid } from "./academyPayments.js";
import { discounted, referralDiscount } from "./referrals.js";
import { cleanAvailability, cleanPlan } from "./mentorshipStudents.js";
import { mentorPhoto, recordLevel } from "./mentorLabels.js";
import { clientUrl, sendNotice } from "../utils/mailer.js";

const DAY = 86400000;
const LAPSE_DAYS = 30;
const fail = (status, message) => Object.assign(new Error(message), { status });
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const sameId = (a, b) => String(a) === String(b);
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
};
const log = (actor, target, action, { hpdm, reason } = {}) => MentorshipLog.create({ actor, target, action, hpdm, reason, at: new Date() });
const personName = (u) => (u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown");
const usd = (n) => `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const programLink = () => ({ label: "Open your HPDM program", url: `${clientUrl()}/dashboard/mentorship/hpdm` });

// ---------- The request form ----------
const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;
const pick = (v, list, label) => {
  if (!list.includes(v)) throw fail(400, `Choose ${label}`);
  return v;
};
const optional = (v, list) => (list.includes(v) ? v : list[0]);

export function ageOn(dob, now = new Date()) {
  const d = new Date(dob);
  let age = now.getUTCFullYear() - d.getUTCFullYear();
  const m = now.getUTCMonth() - d.getUTCMonth();
  if (m < 0 || (m === 0 && now.getUTCDate() < d.getUTCDate())) age--;
  return age;
}

function cleanForm(b = {}) {
  const fullName = text(b.fullName, 120);
  if (fullName.length < 3 || !/\s/.test(fullName)) throw fail(400, "Enter your full name");
  const dob = new Date(b.dateOfBirth);
  if (!b.dateOfBirth || Number.isNaN(dob.getTime()) || dob > new Date()) throw fail(400, "Enter your date of birth");
  if (ageOn(dob) < HPDM.minAge) throw fail(403, `HPDM is for people aged ${HPDM.minAge} and over`);
  if (ageOn(dob) > 120) throw fail(400, "Check your date of birth");
  const country = text(b.country, 80);
  if (!country) throw fail(400, "Enter your country");
  const timezone = text(b.timezone, 64);
  try {
    new Intl.DateTimeFormat("en", { timeZone: timezone });
  } catch {
    throw fail(400, "Choose your time zone");
  }
  if (!timezone) throw fail(400, "Choose your time zone");
  if (!TIME.test(b.wakeTime || "") || !TIME.test(b.sleepTime || "")) throw fail(400, "Enter the times you usually wake up and go to sleep");
  const years = Number(b.yearsTrading);
  if (!Number.isFinite(years) || years < 0 || years > 70) throw fail(400, "Enter how many years you've traded (0 if none)");
  const yearsTrading = Math.floor(years);
  const markets = (Array.isArray(b.markets) ? b.markets : []).filter((m) => HPDM_FORM.markets.includes(m));
  if (!markets.length) throw fail(400, "Choose at least one market you want to trade");
  const goal = text(b.goal, 1000);
  const aim = text(b.aim, 1000);
  if (goal.length < 10) throw fail(400, "Describe your goal for the program");
  if (aim.length < 10) throw fail(400, "Describe your aim: where you want to be when the program ends");
  const result = (n) => (yearsTrading >= n ? optional(b.results?.[`year${n}`], HPDM_FORM.results) : undefined);
  return {
    fullName,
    dateOfBirth: dob,
    country,
    timezone,
    language: text(b.language, 60) || "English",
    wakeTime: b.wakeTime,
    sleepTime: b.sleepTime,
    hoursPerWeek: pick(b.hoursPerWeek, HPDM_FORM.hours, "the hours you can study each week"),
    experience: pick(b.experience, HPDM_FORM.experience, "your trading experience"),
    yearsTrading,
    platforms: text(b.platforms, 300),
    markets,
    tradingStyle: pick(b.tradingStyle, HPDM_FORM.styles, "a trading style"),
    results: { year1: result(1), year2: result(2), year3: result(3) },
    capital: optional(b.capital, HPDM_FORM.capital),
    previousLearning: text(b.previousLearning, 1000),
    goal,
    aim,
    notes: text(b.notes, 1000),
  };
}

// ---------- Views ----------
const activeNow = (p, now = new Date()) =>
  p.status === "active" && p.endsAt && new Date(p.endsAt) > now && p.paidChain === academySettings().chain;

const mentorCard = (m) =>
  m && {
    id: m._id,
    name: `${m.firstName || ""} ${(m.lastName || "").slice(0, 1)}.`.trim(),
    fullName: personName(m),
    verified: Boolean(m.mentorship?.verified),
    recordLevel: recordLevel(m.mentorship),
    photo: mentorPhoto(m),
  };

const signature = (s) => (s?.signedAt ? { name: s.name, signedAt: s.signedAt } : null);
const contractView = (p, { studentName, mentorName }) => ({
  version: p.contract?.version || HPDM_CONTRACT.version,
  student: { text: HPDM_CONTRACT.text({ name: studentName || "[student]", role: "student" }), signature: signature(p.contract?.student) },
  mentor: { text: HPDM_CONTRACT.text({ name: mentorName || "[mentor]", role: "mentor" }), signature: signature(p.contract?.mentor) },
});

// What the student pays for their next month.
async function nextMonth(p, user) {
  if (!p.review?.monthlyUsd || !["signing", "awaiting-payment", "active"].includes(p.status)) return null;
  const month = (p.monthsPaid || 0) + 1;
  if (month > p.review.months) return null;
  const { pct } = await referralDiscount(user);
  const afterDiscount = discounted(p.review.monthlyUsd, pct);
  const advanceUsd = month === 1 ? HPDM.assessmentUsd : 0;
  return {
    month,
    months: p.review.months,
    monthlyUsd: p.review.monthlyUsd,
    discountPct: pct,
    afterDiscountUsd: afterDiscount,
    advanceUsd,
    dueUsd: Math.round((afterDiscount - advanceUsd) * 100) / 100,
  };
}

function studentView(p, { mentor } = {}) {
  const offerVisible = !["requested", "review"].includes(p.status) && p.review?.offeredAt;
  return {
    id: p._id,
    status: p.status,
    active: activeNow(p),
    form: p.form,
    assessmentPaidAt: p.assessmentPaidAt,
    offer: offerVisible
      ? {
          strategy: p.review.strategy,
          goals: p.review.goals,
          message: p.review.message,
          months: p.review.months,
          monthlyUsd: p.review.monthlyUsd,
          offeredAt: p.review.offeredAt,
          mentor: mentorCard(mentor),
        }
      : null,
    declineReason: p.status === "declined" ? p.review?.declineReason : undefined,
    refund: p.refund?.due ? { address: p.refund.address, txid: p.refund.txid, refundedAt: p.refund.refundedAt } : null,
    availability: p.availability,
    plan: p.plan,
    changeRequest: p.changeRequest?.at ? p.changeRequest : null,
    agreedAt: p.agreedAt,
    contract: ["signing", "awaiting-payment", "active", "ended"].includes(p.status) ? contractView(p, { studentName: p.form?.fullName, mentorName: personName(mentor) }) : null,
    monthsPaid: p.monthsPaid || 0,
    startsAt: p.startsAt,
    endsAt: p.endsAt,
    withdrawReason: p.withdrawReason,
    endedReason: p.endedReason,
    createdAt: p.createdAt,
  };
}

// Mentors see what helps them teach. Never prices, payments, results, capital or the owners' notes.
function mentorView(p, { student, mentor } = {}) {
  const f = p.form || {};
  return {
    id: p._id,
    status: p.status,
    active: activeNow(p),
    student: { id: p.student, name: f.fullName || personName(student) },
    you: { name: personName(mentor) }, // the name the mentor signs with
    profile: {
      age: f.dateOfBirth ? ageOn(f.dateOfBirth) : undefined,
      country: f.country,
      timezone: f.timezone,
      language: f.language,
      wakeTime: f.wakeTime,
      sleepTime: f.sleepTime,
      hoursPerWeek: f.hoursPerWeek,
      experience: f.experience,
      yearsTrading: f.yearsTrading,
      platforms: f.platforms,
      markets: f.markets,
      tradingStyle: f.tradingStyle,
      previousLearning: f.previousLearning,
      goal: f.goal,
      aim: f.aim,
    },
    program: { strategy: p.review?.strategy, goals: p.review?.goals, months: p.review?.months },
    availability: p.availability,
    plan: p.plan,
    changeRequest: p.changeRequest?.at ? p.changeRequest : null,
    agreedAt: p.agreedAt,
    contract: ["signing", "awaiting-payment", "active", "ended"].includes(p.status) ? contractView(p, { studentName: f.fullName, mentorName: personName(mentor) }) : null,
    startsAt: p.startsAt,
    endsAt: p.endsAt,
    endedReason: p.endedReason,
  };
}

// ---------- Paid ----------
async function applyPaid(invoice) {
  const p = await HpdmProgram.findById(invoice.hpdm);
  if (!p) return;
  if (invoice.plan === "assessment") {
    const done = await HpdmProgram.findOneAndUpdate(
      { _id: p._id, status: "requested" },
      { $set: { status: "review", assessmentInvoice: invoice._id, assessmentPaidAt: new Date() } },
      { new: true }
    );
    if (done) await log(p.student, p.student, "hpdm-assessment-paid", { hpdm: p._id, reason: `Assessment fee paid (receipt ${invoice.receiptNumber || invoice._id})` });
    return;
  }
  if ((p.invoices || []).some((id) => sameId(id, invoice._id))) return; // already applied
  const now = new Date();
  const from = p.status === "active" && p.endsAt && p.endsAt > now ? p.endsAt : now; // paying early extends
  const done = await HpdmProgram.findOneAndUpdate(
    { _id: p._id, invoices: { $ne: invoice._id }, status: { $in: ["awaiting-payment", "active"] } },
    {
      $set: {
        status: "active",
        paidChain: invoice.chain,
        monthsPaid: (p.monthsPaid || 0) + 1,
        endsAt: new Date(from.getTime() + HPDM.monthDays * DAY),
        ...(p.startsAt ? {} : { startsAt: now }),
      },
      $push: { invoices: invoice._id },
    },
    { new: true }
  );
  if (done) await log(p.student, p.student, "hpdm-month-paid", { hpdm: p._id, reason: `${invoice.planLabel || invoice.plan} paid (receipt ${invoice.receiptNumber || invoice._id})` });
}
onInvoicePaid("hpdm", applyPaid);

// A paid invoice whose update didn't finish is applied the next time the program is loaded;
// a program whose paid time ran out (and wasn't renewed within 30 days, or has no months left) ends.
async function reconcile(p) {
  if (!p || !["requested", "awaiting-payment", "active"].includes(p.status)) return p;
  const paid = await AcademyInvoice.find({ hpdm: p._id, status: "paid" }).select("_id plan").lean();
  const applied = new Set((p.invoices || []).map(String));
  let changed = false;
  for (const inv of paid) {
    if (inv.plan === "assessment" ? p.status === "requested" : !applied.has(String(inv._id))) {
      await applyPaid(await AcademyInvoice.findById(inv._id));
      changed = true;
    }
  }
  const fresh = changed ? await HpdmProgram.findById(p._id) : p;
  if (fresh.status === "active" && fresh.endsAt) {
    const ended = new Date(fresh.endsAt).getTime();
    const allPaid = (fresh.monthsPaid || 0) >= (fresh.review?.months || 0);
    if ((allPaid && ended < Date.now()) || ended + LAPSE_DAYS * DAY < Date.now()) {
      fresh.status = "ended";
      fresh.endedReason = allPaid ? "The program's paid months are complete." : "The paid time ran out and wasn't renewed.";
      await fresh.save();
      await log(fresh.student, fresh.student, "hpdm-ended", { hpdm: fresh._id, reason: fresh.endedReason });
    }
  }
  return fresh;
}

// ---------- Student ----------
async function latestProgram(userId) {
  const open = await HpdmProgram.findOne({ student: userId, status: { $in: OPEN_HPDM } }).sort({ createdAt: -1 });
  if (open) return reconcile(open);
  // A declined program stays visible while its refund is outstanding.
  return HpdmProgram.findOne({ student: userId }).sort({ updatedAt: -1 });
}

async function ownProgram(user, id) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p || !sameId(p.student, user._id)) throw fail(404, "Not found");
  return reconcile(p);
}

export async function studentHome(user) {
  const p = await latestProgram(user._id);
  const mentor = p?.review?.mentor ? await User.findById(p.review.mentor).select("firstName lastName mentorship profileImage") : null;
  let invoice = null;
  if (p?.status === "requested") invoice = await currentInvoice(user._id, { product: "hpdm", hpdm: p._id, plan: "assessment" });
  if (["awaiting-payment", "active"].includes(p?.status)) {
    invoice = await currentInvoice(user._id, { product: "hpdm", hpdm: p._id });
    if (invoice?.plan === "assessment") invoice = null;
  }
  return {
    program: p ? studentView(p, { mentor }) : null,
    nextMonth: p ? await nextMonth(p, user) : null,
    invoice,
    isMentor: user.mentorship?.role === "mentor",
    payments: { open: canCheckout(user), testMode: academySettings().testMode },
    hpdm: { assessmentUsd: HPDM.assessmentUsd, minMonthlyUsd: HPDM.minMonthlyUsd, monthDays: HPDM.monthDays, minAge: HPDM.minAge },
    form: HPDM_FORM,
    terms: HPDM_TERMS,
    rules: MENTORSHIP_RULES,
    contract: { version: HPDM_CONTRACT.version, student: HPDM_CONTRACT.text({ name: p?.form?.fullName || "[your full name]", role: "student" }) },
  };
}

export async function submitRequest(user, body = {}) {
  if (user.mentorship?.role === "mentor") throw fail(409, "Mentors can't join as students");
  if (await HpdmProgram.exists({ student: user._id, status: { $in: OPEN_HPDM } })) throw fail(409, "You already have an HPDM request in progress");
  if (await HpdmProgram.exists({ student: user._id, status: { $in: ["declined", "withdrawn"] }, "refund.due": true, "refund.address": { $exists: false } })) {
    throw fail(409, "Give us an address for your refund first");
  }
  if (body.acceptTerms !== true) throw fail(400, "Please read and accept the HPDM terms");
  const form = cleanForm(body.form);
  const p = await HpdmProgram.create({ student: user._id, form, termsVersion: HPDM_TERMS.version });
  await log(user._id, user._id, "hpdm-request", { hpdm: p._id, reason: `${form.fullName} sent an HPDM request` });
  return studentHome(user);
}

export async function payAssessment(user, id, body = {}) {
  const p = await ownProgram(user, id);
  if (p.status !== "requested") throw fail(409, "The assessment fee is already paid");
  return createInvoice(user, "assessment", {
    acceptTerms: body.acceptTerms === true,
    product: "hpdm",
    hpdm: p._id,
    custom: { id: "assessment", label: "HPDM assessment fee", priceUsd: HPDM.assessmentUsd },
  });
}

export async function cancelRequest(user, id) {
  const p = await ownProgram(user, id);
  if (p.status !== "requested") throw fail(409, "This request can't be cancelled here. Contact support.");
  const open = await AcademyInvoice.findOne({ hpdm: p._id, "payments.0": { $exists: true } });
  if (open) throw fail(409, "A payment for this request is already on its way. Contact support.");
  p.status = "cancelled";
  await p.save();
  await log(user._id, user._id, "hpdm-cancelled", { hpdm: p._id, reason: "Cancelled before paying the assessment fee" });
  return studentHome(user);
}

export async function acceptOffer(user, id, body = {}) {
  const p = await ownProgram(user, id);
  if (p.status !== "offered") throw fail(409, "There's no offer waiting for you");
  if (body.acceptRules !== true) throw fail(400, "Please read and accept the mentorship rules");
  p.availability = cleanAvailability(body.availability);
  p.status = "planning";
  await p.save();
  await log(user._id, p.review.mentor, "hpdm-offer-accepted", { hpdm: p._id });
  const mentor = await User.findById(p.review.mentor).select("email firstName");
  await sendNotice(mentor?.email, "New HPDM student", [`Hi ${mentor?.firstName || ""},`, "An HPDM student has accepted their program with you. Open your teaching panel to plan their weekly sessions."], {
    label: "Open your teaching panel",
    url: `${clientUrl()}/dashboard/mentorship/teaching`,
  });
  return studentHome(user);
}

export async function withdraw(user, id, body = {}) {
  const p = await ownProgram(user, id);
  if (!["offered", "planning", "proposed", "signing", "awaiting-payment"].includes(p.status)) throw fail(409, "This program can't be withdrawn here. Contact support.");
  if ((p.monthsPaid || 0) > 0) throw fail(409, "This program has started. Contact support.");
  const turnedDown = p.status === "offered";
  // Nothing has been taught yet, so the assessment fee is refunded in full.
  p.status = "withdrawn";
  p.withdrawReason = text(body.reason, 1000);
  p.set("refund.due", true);
  await p.save();
  await log(user._id, user._id, "hpdm-withdrawn", {
    hpdm: p._id,
    reason: `${turnedDown ? "Offer turned down" : "Withdrawn"} by the student; assessment fee to be refunded${p.withdrawReason ? `: ${p.withdrawReason}` : ""}`,
  });
  return studentHome(user);
}

export async function agreePlan(user, id) {
  const p = await ownProgram(user, id);
  if (p.status !== "proposed") throw fail(409, "There's no plan waiting for you to agree");
  p.status = "signing";
  p.agreedAt = new Date();
  p.changeRequest = undefined;
  p.set("contract.version", HPDM_CONTRACT.version);
  await p.save();
  await log(user._id, p.review.mentor, "hpdm-plan-agreed", { hpdm: p._id, reason: `Plan version ${p.plan.version} agreed` });
  return studentHome(user);
}

export async function requestChanges(user, id, body = {}) {
  const p = await ownProgram(user, id);
  if (p.status !== "proposed") throw fail(409, "There's no plan to change");
  const note = text(body.note, 1000);
  if (note.length < 5) throw fail(400, "Tell your mentor what to change");
  if (body.availability) p.availability = cleanAvailability(body.availability);
  p.status = "planning";
  p.changeRequest = { note, at: new Date() };
  await p.save();
  await log(user._id, p.review.mentor, "hpdm-plan-changes", { hpdm: p._id, reason: note });
  return studentHome(user);
}

const sameName = (a, b) => a.trim().replace(/\s+/g, " ").toLowerCase() === String(b || "").trim().replace(/\s+/g, " ").toLowerCase();

// Student and mentor each sign by typing their name exactly as it's on file.
async function sign(p, who, user, body, ip) {
  if (p.status !== "signing") throw fail(409, "There's nothing to sign right now");
  if (body.accept !== true) throw fail(400, "Tick the box to agree");
  const typed = text(body.fullName, 120);
  const onFile = who === "student" ? p.form.fullName : personName(user);
  if (!sameName(typed, onFile)) throw fail(400, `Type your full name exactly as it's shown: ${onFile}`);
  if (p.contract?.[who]?.signedAt) throw fail(409, "You've already signed");
  const version = p.contract?.version || HPDM_CONTRACT.version;
  p.set({ "contract.version": version, [`contract.${who}`]: { name: typed, signedAt: new Date(), ip: String(ip || "").slice(0, 60), version } });
  if (p.contract?.student?.signedAt && p.contract?.mentor?.signedAt) p.status = "awaiting-payment";
  await p.save();
  await log(user._id, who === "student" ? p.review.mentor : p.student, "hpdm-signed", { hpdm: p._id, reason: `${who === "student" ? "Student" : "Mentor"} signed the teach-only agreement (version ${version})` });
  if (p.status === "awaiting-payment") {
    const student = await User.findById(p.student).select("email");
    await sendNotice(student?.email, "Your HPDM agreement is signed", ["You and your mentor have both signed the teach-only agreement.", "Your first month's invoice is ready to pay on the site. The $2,000 assessment fee is taken off it."], programLink());
  }
  return p;
}

export async function studentSign(user, id, body = {}, ip) {
  const p = await ownProgram(user, id);
  await sign(p, "student", user, body, ip);
  return studentHome(user);
}

export async function payMonth(user, id, body = {}) {
  const p = await ownProgram(user, id);
  if (!["awaiting-payment", "active"].includes(p.status)) throw fail(409, "Both of you must sign the agreement before paying");
  const next = await nextMonth(p, user);
  if (!next) throw fail(409, "Every month of this program is already paid");
  return createInvoice(user, `month-${next.month}`, {
    acceptTerms: body.acceptTerms === true,
    product: "hpdm",
    hpdm: p._id,
    custom: {
      id: `month-${next.month}`,
      label: `HPDM month ${next.month} of ${next.months}${next.advanceUsd ? ` (less the ${usd(next.advanceUsd)} assessment advance)` : ""}`,
      priceUsd: next.dueUsd,
      listPriceUsd: p.review.monthlyUsd,
      discountPct: next.discountPct,
    },
  });
}

const BTC_ADDRESS = /^(bc1|tb1)[02-9ac-hj-np-z]{11,87}$|^[13mn2][a-km-zA-HJ-NP-Z1-9]{25,34}$/;

export async function refundAddress(user, id, body = {}) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p || !sameId(p.student, user._id)) throw fail(404, "Not found");
  if (!p.refund?.due || p.refund.refundedAt) throw fail(409, "There's no refund waiting for an address");
  const address = text(body.address, 100);
  if (!BTC_ADDRESS.test(address)) throw fail(400, "Enter a valid Bitcoin address");
  p.set({ "refund.address": address, "refund.addressAt": new Date() });
  await p.save();
  return studentHome(user);
}

// ---------- Mentor ----------
const MENTOR_STATUSES = ["offered", "planning", "proposed", "signing", "awaiting-payment", "active", "ended"];

async function mentorProgram(user, id) {
  if (user.mentorship?.role !== "mentor") throw fail(403, "Mentors only");
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p || !sameId(p.review?.mentor, user._id) || !MENTOR_STATUSES.includes(p.status)) throw fail(404, "Not found");
  return reconcile(p);
}

export async function teachingPrograms(user) {
  if (user.mentorship?.role !== "mentor") throw fail(403, "Mentors only");
  const found = await HpdmProgram.find({ "review.mentor": user._id, status: { $in: MENTOR_STATUSES } }).sort({ updatedAt: -1 }).limit(100);
  const list = await Promise.all(found.map(reconcile));
  return { programs: list.map((p) => mentorView(p, { mentor: user })) };
}

export async function teachingProgram(user, id) {
  const p = await mentorProgram(user, id);
  return { program: mentorView(p, { mentor: user }) };
}

export async function proposePlan(user, id, body = {}) {
  const p = await mentorProgram(user, id);
  if (user.mentorship?.suspended) throw fail(403, "Your mentor role is suspended");
  if (!["planning", "proposed"].includes(p.status)) throw fail(409, "The plan can only be changed before it's agreed");
  const plan = cleanPlan(body, p.availability);
  p.plan = { ...plan, proposedAt: new Date(), version: (p.plan?.version || 0) + 1 };
  p.status = "proposed";
  await p.save();
  await log(user._id, p.student, "hpdm-plan-proposed", { hpdm: p._id, reason: `${plan.sessions.length} sessions a week, ${plan.outline.length} outline topics` });
  const student = await User.findById(p.student).select("email");
  await sendNotice(student?.email, "Your HPDM weekly plan is ready", ["Your mentor has proposed your weekly study plan. Review it on the site and agree it or ask for changes."], programLink());
  return { program: mentorView(p, { mentor: user }) };
}

export async function mentorSign(user, id, body = {}, ip) {
  const p = await mentorProgram(user, id);
  await sign(p, "mentor", user, body, ip);
  return { program: mentorView(p, { mentor: user }) };
}

// ---------- Owners ----------
async function people(ids) {
  const list = await User.find({ _id: { $in: ids.filter(Boolean) } }).select("firstName lastName username email mentorship").lean();
  return (id) => {
    const u = list.find((x) => sameId(x._id, id));
    return u ? { id: u._id, name: personName(u), email: u.email } : null;
  };
}

export async function adminList({ status } = {}) {
  const query = status === "open" ? { status: { $in: OPEN_HPDM } } : status ? { status: String(status) } : {};
  const found = await HpdmProgram.find(query).sort({ updatedAt: -1 }).limit(200);
  const list = await Promise.all(found.map(reconcile));
  const who = await people(list.flatMap((p) => [p.student, p.review?.mentor]));
  return list.map((p) => ({
    id: p._id,
    status: p.status,
    active: activeNow(p),
    name: p.form?.fullName,
    country: p.form?.country,
    experience: p.form?.experience,
    student: who(p.student),
    mentor: p.review?.mentor ? who(p.review.mentor) : null,
    monthlyUsd: p.review?.monthlyUsd,
    months: p.review?.months,
    monthsPaid: p.monthsPaid || 0,
    refundDue: Boolean(p.refund?.due && !p.refund?.refundedAt),
    assessmentPaidAt: p.assessmentPaidAt,
    endsAt: p.endsAt,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
  }));
}

export async function adminGet(id) {
  checkId(id);
  const p = await reconcile(await HpdmProgram.findById(id));
  if (!p) throw fail(404, "Not found");
  const who = await people([p.student, p.review?.mentor, p.review?.offeredBy, p.review?.declinedBy, p.refund?.refundedBy]);
  const invoices = await AcademyInvoice.find({ hpdm: p._id }).sort({ createdAt: 1 }).lean();
  const entries = await MentorshipLog.find({ hpdm: p._id }).sort({ at: 1 }).lean();
  const names = await people(entries.map((e) => e.actor));
  return {
    program: {
      ...(p.toObject?.() || p),
      id: p._id,
      age: p.form?.dateOfBirth ? ageOn(p.form.dateOfBirth) : undefined,
      student: who(p.student),
      mentor: p.review?.mentor ? who(p.review.mentor) : null,
      offeredBy: p.review?.offeredBy ? who(p.review.offeredBy) : null,
      declinedBy: p.review?.declinedBy ? who(p.review.declinedBy) : null,
      refundedBy: p.refund?.refundedBy ? who(p.refund.refundedBy) : null,
    },
    invoices: invoices.map((i) => ({ id: i._id, plan: i.plan, label: i.planLabel || i.plan, priceUsd: i.priceUsd, listPriceUsd: i.listPriceUsd, discountPct: i.discountPct, status: i.status, paidAt: i.paidAt, receiptNumber: i.receiptNumber, createdAt: i.createdAt })),
    log: entries.map((e) => ({ action: e.action, reason: e.reason, at: e.at, actorName: names(e.actor)?.name || "Unknown" })),
    contract: contractView(p, { studentName: p.form?.fullName, mentorName: p.review?.mentor ? who(p.review.mentor)?.name : null }),
    limits: { minMonthlyUsd: HPDM.minMonthlyUsd, maxMonths: HPDM.maxMonths, assessmentUsd: HPDM.assessmentUsd },
  };
}

export async function adminNotes(admin, id, body = {}) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p) throw fail(404, "Not found");
  p.set("review.privateNotes", text(body.privateNotes, 4000));
  await p.save();
  return adminGet(id);
}

export async function adminOffer(admin, id, body = {}) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p) throw fail(404, "Not found");
  if (!["review", "offered"].includes(p.status)) throw fail(409, p.status === "requested" ? "The assessment fee isn't paid yet" : "An offer can only be sent or changed before the student accepts it");
  checkId(body.mentorId);
  const mentor = await User.findById(body.mentorId);
  if (mentor?.mentorship?.role !== "mentor" || mentor.mentorship.suspended) throw fail(400, "Choose an active mentor");
  if (sameId(mentor._id, p.student)) throw fail(400, "A student can't be their own mentor");
  const strategy = text(body.strategy, 300);
  const goals = text(body.goals, 2000);
  if (strategy.length < 3) throw fail(400, "Name the strategy the student will learn");
  if (goals.length < 10) throw fail(400, "Write the program's learning goals");
  const months = Math.round(Number(body.months));
  if (!Number.isFinite(months) || months < 1 || months > HPDM.maxMonths) throw fail(400, `The program lasts between 1 and ${HPDM.maxMonths} months`);
  const monthlyUsd = Math.round(Number(body.monthlyUsd));
  if (!Number.isFinite(monthlyUsd) || monthlyUsd < HPDM.minMonthlyUsd) throw fail(400, `The monthly price starts at ${usd(HPDM.minMonthlyUsd)}`);
  const resent = p.status === "offered";
  p.set({
    "review.mentor": mentor._id,
    "review.strategy": strategy,
    "review.goals": goals,
    "review.message": text(body.message, 2000),
    "review.months": months,
    "review.monthlyUsd": monthlyUsd,
    "review.offeredAt": new Date(),
    "review.offeredBy": admin._id,
  });
  p.status = "offered";
  await p.save();
  await log(admin._id, p.student, "hpdm-offer", { hpdm: p._id, reason: `${resent ? "Offer changed" : "Offer sent"}: ${strategy}, ${months} month${months === 1 ? "" : "s"} at ${usd(monthlyUsd)} a month, mentor ${personName(mentor)}` });
  const student = await User.findById(p.student).select("email");
  await sendNotice(
    student?.email,
    resent ? "Your HPDM offer has been updated" : "Your HPDM program is ready",
    [
      `Hi ${p.form.fullName},`,
      "The owners have reviewed your request with our mentors and planned your program.",
      `Strategy: ${strategy}. Length: ${months} month${months === 1 ? "" : "s"}. Price: ${usd(monthlyUsd)} a month, with your ${usd(HPDM.assessmentUsd)} assessment fee taken off the first month.`,
      "Open the site to see the full offer, meet your mentor and agree your weekly schedule.",
      "HPDM is education only. It promises no profits, and every payment is made only through the MetaTrader X website.",
    ],
    programLink()
  );
  return adminGet(id);
}

export async function adminDecline(admin, id, body = {}) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p) throw fail(404, "Not found");
  if (!["review", "offered"].includes(p.status)) throw fail(409, "Only requests under review or with an unaccepted offer can be declined");
  const reason = text(body.reason, 1000);
  if (reason.length < 10) throw fail(400, "Give the student a reason");
  p.status = "declined";
  p.set({ "review.declineReason": reason, "review.declinedAt": new Date(), "review.declinedBy": admin._id, "refund.due": true });
  await p.save();
  await log(admin._id, p.student, "hpdm-declined", { hpdm: p._id, reason });
  const student = await User.findById(p.student).select("email");
  await sendNotice(
    student?.email,
    "Your HPDM request",
    [`Hi ${p.form.fullName},`, `We're unable to offer you an HPDM program. ${reason}`, `Your ${usd(HPDM.assessmentUsd)} assessment fee will be refunded in Bitcoin. Open the site and enter the Bitcoin address you'd like the refund sent to.`],
    programLink()
  );
  return adminGet(id);
}

export async function adminRefunded(admin, id, body = {}) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p) throw fail(404, "Not found");
  if (!p.refund?.due || p.refund.refundedAt) throw fail(409, "There's no refund outstanding");
  const txid = text(body.txid, 100);
  if (!/^[0-9a-fA-F]{64}$/.test(txid)) throw fail(400, "Enter the refund's Bitcoin transaction ID");
  p.set({ "refund.txid": txid, "refund.refundedAt": new Date(), "refund.refundedBy": admin._id });
  await p.save();
  await log(admin._id, p.student, "hpdm-refunded", { hpdm: p._id, reason: `Assessment fee refunded: ${txid}` });
  const student = await User.findById(p.student).select("email");
  await sendNotice(student?.email, "Your HPDM assessment fee has been refunded", [`Your ${usd(HPDM.assessmentUsd)} assessment fee has been sent back in Bitcoin.`, `Transaction ID: ${txid}`], programLink());
  return adminGet(id);
}

export async function adminEnd(admin, id, body = {}) {
  checkId(id);
  const p = await HpdmProgram.findById(id);
  if (!p) throw fail(404, "Not found");
  if (!OPEN_HPDM.includes(p.status)) throw fail(409, `This program is already ${p.status}`);
  const reason = text(body.reason, 1000);
  if (reason.length < 10) throw fail(400, "Give a reason");
  p.status = "ended";
  p.endedReason = reason;
  await p.save();
  await log(admin._id, p.student, "hpdm-ended", { hpdm: p._id, reason });
  return adminGet(id);
}

/** Mentors the owners can assign (active, not suspended). */
export async function adminMentors() {
  const list = await User.find({ "mentorship.role": "mentor", "mentorship.suspended": { $ne: true } }).select("firstName lastName username mentorship").lean();
  const busy = await HpdmProgram.find({ "review.mentor": { $in: list.map((m) => m._id) }, status: { $in: OPEN_HPDM } }).select("review.mentor").lean();
  return list.map((m) => ({ id: m._id, name: personName(m), recordLevel: recordLevel(m.mentorship), hpdmStudents: busy.filter((b) => sameId(b.review?.mentor, m._id)).length }));
}

// ---------- Where the member stands (for the mentorship menu) ----------
/** A light summary: the member's open general mentorship and HPDM program, if any. */
export async function summary(user) {
  const now = new Date();
  const [e, h] = await Promise.all([
    MentorshipEnrolment.findOne({ student: user._id, status: { $in: OPEN_ENROLMENT } }).sort({ createdAt: -1 }).lean(),
    HpdmProgram.findOne({
      student: user._id,
      $or: [{ status: { $in: OPEN_HPDM } }, { "refund.due": true, "refund.refundedAt": { $exists: false } }],
    })
      .sort({ createdAt: -1 })
      .lean(),
  ]);
  const live = (x) => x.status === "active" && x.endsAt && new Date(x.endsAt) > now;
  return {
    isMentor: user.mentorship?.role === "mentor",
    general: e ? { status: e.status, active: live(e) } : null,
    hpdm: h ? { status: h.status, active: live(h), refundDue: Boolean(h.refund?.due && !h.refund?.refundedAt) } : null,
  };
}
