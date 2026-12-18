// services/family.js
// Family access. A host starts a family, chooses a plan (3, 4 or 5 people, host included) and
// invites people they know, by username or with a single-use link. Invitees read the family
// agreement and accept or decline. The family qualifies for mentorship when any one of its
// people meets the student requirements, and takes one place with the mentor.
//
// The host pays the mentorship plan and a monthly family plan in Bitcoin. Members have family
// access (group chat, the family's classes and live sessions) only while both are paid; a family
// plan that runs out keeps working for a 3-day grace period. Every step is logged for the owners.
import crypto from "crypto";
import mongoose from "mongoose";
import Family from "../models/Family.js";
import FamilyInvite from "../models/FamilyInvite.js";
import MentorshipEnrolment, { OPEN_ENROLMENT } from "../models/MentorshipEnrolment.js";
import MentorshipLog from "../models/MentorshipLog.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import User from "../models/User.js";
import { FAMILY_AGREEMENT, FAMILY_PLANS, FAMILY_RULES, FAMILY_TERMS } from "../config/familyConfig.js";
import { MENTORSHIP_PLANS } from "../config/mentorshipConfig.js";
import { academySettings } from "../config/academyConfig.js";
import { canCheckout, createInvoice, currentInvoice, onInvoicePaid } from "./academyPayments.js";
import { ownPhoto } from "../utils/profilePhoto.js";
import { mentorPhoto } from "./mentorLabels.js";

const DAY = 86400000;
const fail = (status, message) => Object.assign(new Error(message), { status });
const sameId = (a, b) => String(a) === String(b);
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
};
const log = (actor, target, action, { family, enrolment, reason } = {}) =>
  MentorshipLog.create({ actor, target, action, family, enrolment, reason, at: new Date() });
const hashToken = (token) => crypto.createHash("sha256").update(String(token)).digest("hex");
const shortName = (u) => (u ? `${u.firstName || u.username || ""} ${(u.lastName || "").slice(0, 1)}${u.lastName ? "." : ""}`.trim() : "Unknown");
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PERSON_FIELDS = "username firstName lastName profileImage role mentorship accountType";

// ---------- Lookups ----------
/** The open family this person hosts or belongs to, and their part in it. */
export async function familyOf(userId) {
  const f = await Family.findOne({ status: "open", $or: [{ host: userId }, { "members.user": userId }] });
  if (!f) return { family: null, role: null };
  return { family: f, role: sameId(f.host, userId) ? "host" : "member" };
}

export const hostedFamily = async (userId) => Family.findOne({ status: "open", host: userId });

const places = (f) => FAMILY_PLANS[f.tier]?.people || 3;
const peopleIn = (f) => [f.host, ...f.members.map((m) => m.user)];

/** The host's mentorship that the family shares (the newest open one). */
export const familyEnrolment = (f) =>
  MentorshipEnrolment.findOne({ student: f.host, family: f._id, status: { $in: OPEN_ENROLMENT } }).sort({ createdAt: -1 });

const enrolmentActive = (e, now = new Date()) =>
  Boolean(e && e.status === "active" && e.endsAt && new Date(e.endsAt) > now && e.paidChain === academySettings().chain);

/** Whether the family plan is paid, in its grace days, or neither. */
export function planState(f, now = new Date()) {
  const chain = academySettings().chain;
  const until = f.paidUntil && f.paidChain === chain ? new Date(f.paidUntil) : null;
  const graceEnds = until ? new Date(until.getTime() + FAMILY_RULES.graceDays * DAY) : null;
  const paid = Boolean(until && until > now);
  const inGrace = Boolean(!paid && graceEnds && graceEnds > now);
  const daysLeft = paid ? Math.ceil((until - now) / DAY) : 0;
  return { paid, inGrace, paidUntil: until, graceEnds, daysLeft, dueSoon: paid && daysLeft <= FAMILY_RULES.reminderDays };
}

/** Members' family access: the family is open, its mentorship is paid and its family plan is paid (or in grace). */
export async function familyAccess(f, now = new Date()) {
  if (!f || f.status !== "open") return { active: false, reason: "closed" };
  const e = await familyEnrolment(f);
  const plan = planState(f, now);
  if (!enrolmentActive(e, now)) return { active: false, reason: "mentorship", plan, enrolment: e };
  if (!plan.paid && !plan.inGrace) return { active: false, reason: "family-plan", plan, enrolment: e };
  return { active: true, reason: null, plan, enrolment: e };
}

/** Premium families get 5% off the host's mentorship plans while the Premium plan is paid. */
export async function familyMentorshipDiscount(userId) {
  const f = await hostedFamily(userId);
  if (!f) return 0;
  const plan = planState(f);
  return plan.paid ? FAMILY_PLANS[f.tier]?.mentorshipDiscountPct || 0 : 0;
}

/** A family meets the student requirements when any one of its people does. */
export async function familyEligibility(f) {
  const { eligibility } = await import("./mentorshipStudents.js");
  const people = await User.find({ _id: { $in: peopleIn(f) } }).select("username role").lean();
  const checks = await Promise.all(people.map(async (u) => ({ id: u._id, username: u.username, eligible: (await eligibility(u)).eligible })));
  return { eligible: checks.some((c) => c.eligible), people: checks };
}

// ---------- Paid ----------
async function activate(invoice) {
  const f = await Family.findById(invoice.family);
  if (!f || (f.invoices || []).some((id) => sameId(id, invoice._id))) return;
  const plan = FAMILY_PLANS[invoice.plan];
  if (!plan) return;
  const now = new Date();
  const running = f.paidUntil && f.paidChain === invoice.chain && new Date(f.paidUntil) > now;
  const from = running ? new Date(f.paidUntil) : now;
  const done = await Family.findOneAndUpdate(
    { _id: f._id, invoices: { $ne: invoice._id } },
    { $set: { paidUntil: new Date(from.getTime() + plan.days * DAY), paidChain: invoice.chain, tier: plan.id }, $push: { invoices: invoice._id } },
    { new: true }
  );
  if (done) await log(f.host, f.host, "family-paid", { family: f._id, reason: `${plan.label} paid (receipt ${invoice.receiptNumber || invoice._id})` });
}
onInvoicePaid("family", activate);

// A paid invoice whose activation didn't finish is applied the next time the family is loaded.
async function reconcile(f) {
  const paid = await AcademyInvoice.find({ family: f._id, status: "paid" }).select("_id").lean();
  const applied = new Set((f.invoices || []).map(String));
  let changed = false;
  for (const inv of paid) {
    if (!applied.has(String(inv._id))) {
      await activate(await AcademyInvoice.findById(inv._id));
      changed = true;
    }
  }
  return changed ? Family.findById(f._id) : f;
}

// ---------- Views ----------
const personView = (u) => (u ? { id: u._id, username: u.username, name: shortName(u), photo: ownPhoto(u) } : null);

const planList = () => Object.values(FAMILY_PLANS).map((p) => ({ ...p, invites: p.people - 1, perPersonUsd: Math.round((p.priceUsd / p.people) * 100) / 100 }));

async function inviteViews(f) {
  const list = await FamilyInvite.find({ family: f._id, status: "pending", expiresAt: { $gt: new Date() } }).sort({ createdAt: -1 }).lean();
  const people = await User.find({ _id: { $in: list.map((i) => i.invitee).filter(Boolean) } }).select(PERSON_FIELDS).lean();
  return list.map((i) => ({
    id: i._id,
    kind: i.kind,
    invitee: i.invitee ? personView(people.find((p) => sameId(p._id, i.invitee))) : null,
    expiresAt: i.expiresAt,
    createdAt: i.createdAt,
  }));
}

const openInviteCount = (f) => FamilyInvite.countDocuments({ family: f._id, status: "pending", expiresAt: { $gt: new Date() } });

async function familyView(f, viewer) {
  f = await reconcile(f);
  const isHost = sameId(f.host, viewer._id);
  const users = await User.find({ _id: { $in: peopleIn(f) } }).select(PERSON_FIELDS).lean();
  const find = (id) => users.find((u) => sameId(u._id, id));
  const access = await familyAccess(f);
  const e = access.enrolment;
  const mentor = e ? await User.findById(e.mentor).select("firstName lastName mentorship profileImage").lean() : null;
  const pending = isHost ? await inviteViews(f) : [];
  const elig = isHost ? await familyEligibility(f) : null;
  const plan = FAMILY_PLANS[f.tier];
  return {
    id: f._id,
    role: isHost ? "host" : "member",
    tier: f.tier,
    planLabel: plan?.label,
    places: places(f),
    host: personView(find(f.host)),
    members: f.members.map((m) => ({
      ...personView(find(m.user)),
      joinedAt: m.joinedAt,
      ...(elig ? { meetsRequirements: Boolean(elig.people.find((p) => sameId(p.id, m.user))?.eligible) } : {}),
    })),
    eligibility: elig && { eligible: elig.eligible, hostMeets: Boolean(elig.people.find((p) => sameId(p.id, f.host))?.eligible) },
    invites: pending,
    freePlaces: Math.max(0, places(f) - 1 - f.members.length - pending.length),
    access: { active: access.active, reason: access.reason },
    plan: planState(f),
    paidOnce: Boolean(f.invoices?.length),
    mentorship: e
      ? {
          id: isHost ? e._id : undefined,
          status: e.status,
          active: enrolmentActive(e),
          planLabel: MENTORSHIP_PLANS[e.planId]?.label || e.planId,
          endsAt: e.endsAt,
          // Members see the family's classes and live sessions; times are in the host's time zone.
          schedule: access.active || isHost ? { timezone: e.availability?.timezone, sessions: e.plan?.sessions || [], outline: e.plan?.outline || [] } : null,
        }
      : null,
    mentor: mentor && { name: shortName(mentor), photo: mentorPhoto(mentor) },
    createdAt: f.createdAt,
  };
}

// ---------- Home ----------
export async function familyHome(user) {
  const { family } = await familyOf(user._id);
  const now = new Date();
  const mine = await FamilyInvite.find({ kind: "user", invitee: user._id, status: "pending", expiresAt: { $gt: now } }).sort({ createdAt: -1 }).lean();
  const hosts = await User.find({ _id: { $in: mine.map((i) => i.host) } }).select(PERSON_FIELDS).lean();
  const isHost = family && sameId(family.host, user._id);
  return {
    family: family ? await familyView(family, user) : null,
    invitesForMe: await Promise.all(mine.map((i) => inviteForInvitee(i, hosts.find((h) => sameId(h._id, i.host))))),
    plans: planList(),
    rules: FAMILY_RULES,
    agreement: FAMILY_AGREEMENT,
    terms: FAMILY_TERMS,
    payments: { open: canCheckout(user), testMode: academySettings().testMode },
    invoice: isHost ? await currentInvoice(user._id, { product: "family", family: family._id }) : null,
    canStart: !family && user.mentorship?.role !== "mentor",
    // For the cost comparison: a one-month mentorship plan for one person.
    mentorshipMonthUsd: MENTORSHIP_PLANS.month1?.priceUsd,
  };
}

async function inviteForInvitee(i, host) {
  const f = await Family.findById(i.family).lean();
  const e = f ? await familyEnrolment(f) : null;
  const mentor = e ? await User.findById(e.mentor).select("firstName lastName mentorship profileImage").lean() : null;
  return {
    id: i._id,
    kind: i.kind,
    host: personView(host),
    planLabel: FAMILY_PLANS[f?.tier]?.label,
    places: f ? places(f) : null,
    members: f ? f.members.length + 1 : null,
    mentor: mentor && { name: shortName(mentor), photo: mentorPhoto(mentor) },
    expiresAt: i.expiresAt,
  };
}

// ---------- Host ----------
function cleanTier(tier) {
  if (!FAMILY_PLANS[tier]) throw fail(400, "Choose a family plan");
  return tier;
}

async function assertFree(userId, { self = "You" } = {}) {
  const { family } = await familyOf(userId);
  if (family) throw fail(409, self === "You" ? "You're already in a family. Leave it first." : `${self} is already in a family`);
}

export async function startFamily(user, body = {}) {
  if (user.mentorship?.role === "mentor") throw fail(409, "Mentors can't start a family");
  const tier = cleanTier(body.tier);
  if (body.acceptAgreement !== true) throw fail(400, "Please read and accept the family agreement");
  await assertFree(user._id);
  const f = await Family.create({ host: user._id, tier, agreementVersion: FAMILY_AGREEMENT.version });
  // A mentorship the host already has becomes the family's place.
  await MentorshipEnrolment.updateMany({ student: user._id, status: { $in: OPEN_ENROLMENT } }, { $set: { family: f._id } });
  if (user.accountType !== "family") await User.updateOne({ _id: user._id }, { $set: { accountType: "family" } });
  await log(user._id, user._id, "family-started", { family: f._id, reason: FAMILY_PLANS[tier].label });
  return familyView(f, user);
}

async function ownFamily(user) {
  const f = await hostedFamily(user._id);
  if (!f) throw fail(404, "You don't host a family");
  return f;
}

/** Before the first payment the host can switch plans freely; after that the plan changes when a new month is paid. */
export async function setTier(user, body = {}) {
  const f = await ownFamily(user);
  const tier = cleanTier(body.tier);
  if (f.invoices?.length) throw fail(409, "Your plan changes when you pay for a month on the new plan");
  const pending = await openInviteCount(f);
  if (FAMILY_PLANS[tier].people < f.members.length + 1 + pending) throw fail(409, "That plan has fewer places than your family and open invites. Remove someone or cancel an invite first.");
  f.tier = tier;
  await f.save();
  await log(user._id, user._id, "family-tier", { family: f._id, reason: FAMILY_PLANS[tier].label });
  return familyView(f, user);
}

export async function payFamily(user, body = {}) {
  const f = await reconcile(await ownFamily(user));
  const tier = cleanTier(body.tier || f.tier);
  const plan = FAMILY_PLANS[tier];
  if (plan.people < f.members.length + 1) throw fail(409, `${plan.label} has ${plan.people} places and your family has ${f.members.length + 1} people. Remove someone first.`);
  const e = await familyEnrolment(f);
  if (!e || !["awaiting-payment", "active"].includes(e.status)) {
    throw fail(409, "Agree a mentorship plan with your mentor first. The family plan is paid alongside it.");
  }
  return createInvoice(user, tier, {
    acceptTerms: body.acceptTerms === true,
    product: "family",
    family: f._id,
    custom: { id: tier, label: plan.label, priceUsd: plan.priceUsd, listPriceUsd: plan.priceUsd, discountPct: 0 },
  });
}

/** Members only see usernames and profile pictures, to pick the right person. */
export async function searchPeople(user, q) {
  const term = typeof q === "string" ? q.trim().replace(/^@/, "") : "";
  if (term.length < 3) return { people: [] };
  const found = await User.find({
    username: { $regex: `^${escapeRegex(term.slice(0, 40))}`, $options: "i" },
    _id: { $ne: user._id },
    "mentorship.role": { $ne: "mentor" },
  })
    .select("username profileImage")
    .limit(8)
    .lean();
  return { people: found.map((u) => ({ username: u.username, photo: ownPhoto(u) })) };
}

async function roomForInvite(f) {
  const pending = await openInviteCount(f);
  if (f.members.length + 1 + pending >= places(f)) {
    throw fail(409, "Every place in your family is taken or already invited. Cancel an invite or choose a bigger plan.");
  }
}

export async function inviteByUsername(user, body = {}) {
  const f = await ownFamily(user);
  const username = typeof body.username === "string" ? body.username.trim().replace(/^@/, "") : "";
  if (!username) throw fail(400, "Choose who to invite");
  const invitee = await User.findOne({ username: { $regex: `^${escapeRegex(username)}$`, $options: "i" } }).select(PERSON_FIELDS);
  if (!invitee) throw fail(404, "No member with that username");
  if (sameId(invitee._id, user._id)) throw fail(400, "You're already the host");
  if (invitee.mentorship?.role === "mentor") throw fail(409, "Mentors can't join a family");
  await assertFree(invitee._id, { self: invitee.username });
  if (await FamilyInvite.exists({ family: f._id, invitee: invitee._id, status: "pending", expiresAt: { $gt: new Date() } })) {
    throw fail(409, `${invitee.username} already has an invite from you`);
  }
  await roomForInvite(f);
  const invite = await FamilyInvite.create({
    family: f._id,
    host: user._id,
    kind: "user",
    invitee: invitee._id,
    expiresAt: new Date(Date.now() + FAMILY_RULES.inviteDays * DAY),
  });
  await log(user._id, invitee._id, "family-invite", { family: f._id, reason: `Invited ${invitee.username}` });
  return { invite: { id: invite._id, kind: "user", invitee: personView(invitee), expiresAt: invite.expiresAt } };
}

/** A single-use link. The token is shown once; only its hash is stored. */
export async function createLink(user) {
  const f = await ownFamily(user);
  await roomForInvite(f);
  const token = crypto.randomBytes(24).toString("base64url");
  const invite = await FamilyInvite.create({
    family: f._id,
    host: user._id,
    kind: "link",
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + FAMILY_RULES.inviteDays * DAY),
  });
  await log(user._id, user._id, "family-invite", { family: f._id, reason: "Created an invite link" });
  return { invite: { id: invite._id, kind: "link", expiresAt: invite.expiresAt }, token };
}

export async function cancelInvite(user, id) {
  checkId(id);
  const f = await ownFamily(user);
  const done = await FamilyInvite.findOneAndUpdate({ _id: id, family: f._id, status: "pending" }, { $set: { status: "cancelled", answeredAt: new Date(), answeredBy: user._id } });
  if (!done) throw fail(404, "Invite not found");
  await log(user._id, done.invitee || user._id, "family-invite-cancelled", { family: f._id });
  return { ok: true };
}

export async function removeMember(user, memberId) {
  checkId(memberId);
  const f = await ownFamily(user);
  const done = await Family.findOneAndUpdate({ _id: f._id, "members.user": memberId }, { $pull: { members: { user: memberId } } }, { new: true });
  if (!done) throw fail(404, "Member not found");
  await log(user._id, memberId, "family-removed", { family: f._id, reason: "Removed by the host" });
  return familyView(done, user);
}

export async function closeFamily(user, body = {}) {
  const f = await ownFamily(user);
  if (body.confirm !== true) throw fail(400, "Confirm that you want to close your family");
  f.status = "closed";
  f.closedAt = new Date();
  f.closedReason = "Closed by the host";
  await f.save();
  await FamilyInvite.updateMany({ family: f._id, status: "pending" }, { $set: { status: "cancelled", answeredAt: new Date() } });
  // The host's mentorship carries on as a single student's.
  await MentorshipEnrolment.updateMany({ family: f._id }, { $unset: { family: "" } });
  await log(user._id, user._id, "family-closed", { family: f._id, reason: f.closedReason });
  return { ok: true };
}

// ---------- Invitee ----------
async function pendingInvite(filter) {
  const i = await FamilyInvite.findOne({ ...filter, status: "pending" });
  if (!i || i.expiresAt <= new Date()) throw fail(404, "This invite has expired or was already used. Ask the host for a new one.");
  const f = await Family.findById(i.family);
  if (!f || f.status !== "open") throw fail(404, "This family has closed");
  return { i, f };
}

/** What the invite screen shows for a link, once the person has logged in or registered. */
export async function linkPreview(user, token) {
  const { i, f } = await pendingInvite({ tokenHash: hashToken(token), kind: "link" });
  if (sameId(f.host, user._id)) throw fail(409, "This is your own family's invite link. Send it to the person you're inviting.");
  const host = await User.findById(f.host).select(PERSON_FIELDS).lean();
  return { invite: await inviteForInvitee(i, host), agreement: FAMILY_AGREEMENT };
}

async function join(user, i, f, body) {
  if (body.acceptAgreement !== true) throw fail(400, "Please read and accept the family agreement");
  if (user.mentorship?.role === "mentor") throw fail(409, "Mentors can't join a family");
  if (sameId(f.host, user._id)) throw fail(409, "You're the host of this family");
  await assertFree(user._id);
  // The invite is used first, so a link can't be accepted twice at once.
  const used = await FamilyInvite.findOneAndUpdate(
    { _id: i._id, status: "pending", expiresAt: { $gt: new Date() } },
    { $set: { status: "accepted", answeredBy: user._id, answeredAt: new Date() } }
  );
  if (!used) throw fail(404, "This invite has expired or was already used. Ask the host for a new one.");
  const max = places(f) - 1;
  const joined = await Family.findOneAndUpdate(
    { _id: f._id, status: "open", "members.user": { $ne: user._id }, [`members.${max - 1}`]: { $exists: false } },
    { $push: { members: { user: user._id, joinedAt: new Date(), agreementVersion: FAMILY_AGREEMENT.version, invite: i._id } } },
    { new: true }
  );
  if (!joined) {
    await FamilyInvite.updateOne({ _id: i._id }, { $set: { status: "pending" }, $unset: { answeredBy: "", answeredAt: "" } });
    throw fail(409, "This family is full. Ask the host to make room.");
  }
  await log(user._id, f.host, "family-joined", { family: f._id, reason: `${user.username} joined` });
  return familyView(joined, user);
}

export async function acceptInvite(user, id, body = {}) {
  checkId(id);
  const { i, f } = await pendingInvite({ _id: id, kind: "user", invitee: user._id });
  return join(user, i, f, body);
}

export async function acceptLink(user, token, body = {}) {
  const { i, f } = await pendingInvite({ tokenHash: hashToken(token), kind: "link" });
  return join(user, i, f, body);
}

export async function declineInvite(user, id) {
  checkId(id);
  const done = await FamilyInvite.findOneAndUpdate(
    { _id: id, kind: "user", invitee: user._id, status: "pending" },
    { $set: { status: "declined", answeredBy: user._id, answeredAt: new Date() } }
  );
  if (!done) throw fail(404, "Invite not found");
  await log(user._id, done.host, "family-declined", { family: done.family });
  return { ok: true };
}

export async function declineLink(user, token) {
  const { i, f } = await pendingInvite({ tokenHash: hashToken(token), kind: "link" });
  await FamilyInvite.updateOne({ _id: i._id, status: "pending" }, { $set: { status: "declined", answeredBy: user._id, answeredAt: new Date() } });
  await log(user._id, f.host, "family-declined", { family: f._id, reason: "Declined an invite link" });
  return { ok: true };
}

export async function leaveFamily(user) {
  const { family, role } = await familyOf(user._id);
  if (!family) throw fail(404, "You're not in a family");
  if (role === "host") throw fail(409, "Hosts close the family instead of leaving it");
  await Family.updateOne({ _id: family._id }, { $pull: { members: { user: user._id } } });
  await log(user._id, family.host, "family-left", { family: family._id, reason: `${user.username} left` });
  return { ok: true };
}

// ---------- Mentors and owners ----------
/** The family members a mentor teaches through a family (for their panel and journal access). */
export async function familyMembersFor(enrolment) {
  if (!enrolment?.family) return [];
  const f = await Family.findById(enrolment.family).lean();
  if (!f || f.status !== "open" || !sameId(f.host, enrolment.student)) return [];
  const users = await User.find({ _id: { $in: f.members.map((m) => m.user) } }).select("username firstName lastName").lean();
  return f.members.map((m) => {
    const u = users.find((x) => sameId(x._id, m.user));
    return { id: m.user, username: u?.username, name: u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown", joinedAt: m.joinedAt };
  });
}

/** True when `studentId` is in a family that this mentor teaches. */
export async function mentorTeachesMember(mentorId, studentId) {
  const fams = await Family.find({ status: "open", "members.user": studentId }).select("_id").lean();
  if (!fams.length) return false;
  return Boolean(await MentorshipEnrolment.exists({ mentor: mentorId, family: { $in: fams.map((f) => f._id) }, status: { $in: [...OPEN_ENROLMENT, "ended"] } }));
}

export async function adminFamilies() {
  const list = await Family.find({}).sort({ updatedAt: -1 }).limit(200).lean();
  const hosts = await User.find({ _id: { $in: list.map((f) => f.host) } }).select("username firstName lastName email").lean();
  return {
    families: list.map((f) => {
      const h = hosts.find((u) => sameId(u._id, f.host));
      return {
        id: f._id,
        status: f.status,
        tier: f.tier,
        planLabel: FAMILY_PLANS[f.tier]?.label,
        host: h ? { username: h.username, name: `${h.firstName || ""} ${h.lastName || ""}`.trim(), email: h.email } : null,
        people: f.members.length + 1,
        places: places(f),
        plan: planState(f),
        createdAt: f.createdAt,
      };
    }),
  };
}
