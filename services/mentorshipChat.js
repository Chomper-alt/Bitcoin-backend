// services/mentorshipChat.js
// Chat between a mentor and their student, inside MetaTrader X. There is one chat per general
// mentorship or HPDM program, open once the mentor is teaching the student (after the mentor
// accepts, or after the student accepts the HPDM offer). When the program ends the chat stays
// readable but closes for new messages.
//
// Messages that look like contact details, payments or account access outside the site are
// flagged for a moderator (an admin). They're still delivered; the sender is told a moderator
// will review it. Admins open a chat only to moderate it, and every opening is logged.
import mongoose from "mongoose";
import MentorshipThread from "../models/MentorshipThread.js";
import MentorshipMessage from "../models/MentorshipMessage.js";
import MentorshipEnrolment from "../models/MentorshipEnrolment.js";
import HpdmProgram from "../models/HpdmProgram.js";
import MentorshipLog from "../models/MentorshipLog.js";
import User from "../models/User.js";
import { chatFlags, FLAG_LABELS } from "./chatFlags.js";
import { mentorPhoto } from "./mentorLabels.js";
import Family from "../models/Family.js";
import { familyAccess } from "./family.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const sameId = (a, b) => String(a) === String(b);
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Chat not found");
};
const personName = (u) => (u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown");
const shortName = (u) => (u ? `${u.firstName || u.username || ""} ${(u.lastName || "").slice(0, 1)}${u.lastName ? "." : ""}`.trim() : "Unknown");

export const MAX_MESSAGE = 2000;
const PER_MINUTE = 20;

// Chat opens once the mentor is teaching the student; these statuses allow new messages.
// Family group chats follow the host's mentorship; members also need family access.
const OPEN = {
  enrolment: ["planning", "proposed", "awaiting-payment", "active"],
  hpdm: ["planning", "proposed", "signing", "awaiting-payment", "active"],
  family: ["planning", "proposed", "awaiting-payment", "active"],
};
// The chat is listed (read-only once closed) for these.
const LISTED = {
  enrolment: [...OPEN.enrolment, "ended", "cancelled"],
  hpdm: [...OPEN.hpdm, "ended", "cancelled", "withdrawn"],
  family: [...OPEN.enrolment, "ended", "cancelled"],
};

// Languages both free translators support (ML Kit in the app, Chrome's built-in one on the web).
export const CHAT_LANGUAGES = {
  en: "English", es: "Spanish", fr: "French", de: "German", pt: "Portuguese", it: "Italian", nl: "Dutch", pl: "Polish",
  ru: "Russian", uk: "Ukrainian", tr: "Turkish", ar: "Arabic", fa: "Persian", he: "Hebrew", hi: "Hindi", bn: "Bengali",
  ur: "Urdu", zh: "Chinese", ja: "Japanese", ko: "Korean", id: "Indonesian", ms: "Malay", vi: "Vietnamese", th: "Thai",
  tl: "Filipino", sw: "Swahili", ro: "Romanian", el: "Greek", cs: "Czech", sv: "Swedish",
};
const cleanLang = (v) => (typeof v === "string" && CHAT_LANGUAGES[v.slice(0, 2).toLowerCase()] ? v.slice(0, 2).toLowerCase() : null);

// ---------- Threads ----------
const programStatus = async (t) =>
  t.kind === "hpdm"
    ? (await HpdmProgram.findById(t.ref).select("status").lean())?.status
    : (await MentorshipEnrolment.findById(t.ref).select("status").lean())?.status;

const PROGRAM_NAMES = { enrolment: "General mentorship", hpdm: "HPDM", family: "Family group" };

// Family members (not the host) of a family thread's family, while the family is open.
async function familyOfThread(t) {
  if (t.kind !== "family" || !t.family) return null;
  return Family.findById(t.family);
}
const isMemberOf = (f, userId) => Boolean(f && f.status === "open" && f.members.some((m) => sameId(m.user, userId)));

/** Makes sure every teaching relationship the member is in has a chat. */
async function syncThreads(user) {
  const isMentor = user.mentorship?.role === "mentor";
  const me = isMentor ? "mentor" : "student";
  const [enrolments, programs] = await Promise.all([
    MentorshipEnrolment.find({ [me]: user._id, status: { $in: LISTED.enrolment } }).select("student mentor status family").lean(),
    HpdmProgram.find({ [isMentor ? "review.mentor" : "student"]: user._id, status: { $in: LISTED.hpdm } }).select("student review status").lean(),
  ]);
  // Families: the host's and the mentor's enrolments that a family shares, and the families this person is a member of.
  const memberOf = isMentor ? [] : await Family.find({ status: "open", "members.user": user._id }).select("_id").lean();
  const familyEnrolments = [
    ...enrolments.filter((e) => e.family),
    ...(memberOf.length ? await MentorshipEnrolment.find({ family: { $in: memberOf.map((f) => f._id) }, status: { $in: LISTED.family } }).select("student mentor status family").lean() : []),
  ];
  const wanted = [
    ...enrolments.map((e) => ({ kind: "enrolment", ref: e._id, student: e.student, mentor: e.mentor, status: e.status })),
    ...programs.filter((p) => p.review?.mentor).map((p) => ({ kind: "hpdm", ref: p._id, student: p.student, mentor: p.review.mentor, status: p.status })),
    ...familyEnrolments.map((e) => ({ kind: "family", ref: e._id, student: e.student, mentor: e.mentor, status: e.status, family: e.family })),
  ];
  const out = [];
  for (const w of wanted) {
    let t = await MentorshipThread.findOne({ kind: w.kind, ref: w.ref });
    // A closed program that never chatted doesn't need an empty chat.
    if (!t && !OPEN[w.kind].includes(w.status)) continue;
    if (!t) {
      try {
        t = await MentorshipThread.create({ kind: w.kind, ref: w.ref, student: w.student, mentor: w.mentor, ...(w.family ? { family: w.family } : {}) });
      } catch (err) {
        if (err.code !== 11000) throw err;
        t = await MentorshipThread.findOne({ kind: w.kind, ref: w.ref });
      }
    }
    // A member who was removed, or a closed family, loses the group chat.
    if (w.kind === "family" && !isMentor && !sameId(w.student, user._id) && !isMemberOf(await Family.findById(w.family), user._id)) continue;
    out.push({ thread: t, status: w.status });
  }
  return out;
}

async function threadFor(user, id) {
  checkId(id);
  const t = await MentorshipThread.findById(id);
  if (!t) throw fail(404, "Chat not found");
  let side = sameId(t.student, user._id) ? "student" : sameId(t.mentor, user._id) ? "mentor" : null;
  if (!side && t.kind === "family" && isMemberOf(await familyOfThread(t), user._id)) side = "student";
  if (!side) throw fail(404, "Chat not found");
  return { t, side };
}

// Members write in a family chat only while the family has access; the host and mentor follow the mentorship.
async function canWriteFamily(t, user) {
  if (t.kind !== "family") return true;
  const f = await familyOfThread(t);
  if (!f || f.status !== "open") return false;
  if (sameId(f.host, user._id) || sameId(t.mentor, user._id)) return true;
  return (await familyAccess(f)).active;
}

function threadView(t, { side, status, other, unread = 0, writable = true }) {
  return {
    id: t._id,
    kind: t.kind,
    program: PROGRAM_NAMES[t.kind],
    me: side,
    canWrite: OPEN[t.kind].includes(status) && writable,
    status,
    other: other && {
      name: side === "student" ? shortName(other) : t.kind === "family" ? `${personName(other)}'s family` : personName(other),
      role: side === "student" ? "Mentor" : t.kind === "family" ? "Family" : "Student",
      photo: side === "student" ? mentorPhoto(other) : null,
    },
    lastMessage: t.lastMessage || "",
    lastMessageAt: t.lastMessageAt || null,
    unread,
  };
}

// In family chats each member has their own read marker; the mentor uses readMentor.
const readAt = (t, side, userId) =>
  t.kind === "family" && side === "student" ? (t.reads || []).find((r) => sameId(r.user, userId))?.at : t[side === "student" ? "readStudent" : "readMentor"];

const unreadFor = (t, side, userId = side === "student" ? t.student : t.mentor) => {
  const since = readAt(t, side, userId);
  return MentorshipMessage.countDocuments({ thread: t._id, sender: { $ne: userId }, ...(since ? { createdAt: { $gt: since } } : {}) });
};

async function markRead(t, side, userId) {
  if (t.kind === "family" && side === "student") {
    await MentorshipThread.updateOne({ _id: t._id }, { $pull: { reads: { user: userId } } });
    await MentorshipThread.updateOne({ _id: t._id }, { $push: { reads: { user: userId, at: new Date() } } });
    return;
  }
  await MentorshipThread.updateOne({ _id: t._id }, { $set: { [side === "student" ? "readStudent" : "readMentor"]: new Date() } });
}

function messageView(m, { viewer, names, moderator = false }) {
  const mine = sameId(m.sender, viewer);
  return {
    id: m._id,
    mine,
    role: m.role,
    sender: m.role === "moderator" ? "MetaTrader X moderator" : names[String(m.sender)] || "",
    text: m.text,
    lang: m.lang || null,
    at: m.createdAt,
    // The sender sees that a moderator will review it; the other person isn't told.
    ...(m.flags?.length && (mine || moderator) ? { flags: m.flags.map((f) => FLAG_LABELS[f] || f) } : {}),
    ...(moderator && m.flags?.length ? { review: m.review?.status || "open" } : {}),
  };
}

async function namesFor(t) {
  // Family chats name every sender who wrote, including members who have since left.
  const senders = t.kind === "family" ? await MentorshipMessage.distinct("sender", { thread: t._id }) : [];
  const f = t.kind === "family" ? await familyOfThread(t) : null;
  const ids = [t.student, t.mentor, ...senders, ...(f ? f.members.map((m) => m.user) : [])];
  const users = await User.find({ _id: { $in: ids } }).select("firstName lastName username mentorship profileImage").lean();
  const student = users.find((u) => sameId(u._id, t.student));
  const mentor = users.find((u) => sameId(u._id, t.mentor));
  const names = Object.fromEntries(users.map((u) => [String(u._id), t.kind === "family" ? shortName(u) : personName(u)]));
  names[String(t.mentor)] = shortName(mentor);
  return { student, mentor, names };
}

// ---------- Members ----------
export async function listChats(user) {
  const found = await syncThreads(user);
  const side = user.mentorship?.role === "mentor" ? "mentor" : "student";
  const others = await User.find({ _id: { $in: found.map(({ thread }) => (side === "student" ? thread.mentor : thread.student)) } })
    .select("firstName lastName username mentorship profileImage")
    .lean();
  const chats = await Promise.all(
    found.map(async ({ thread, status }) =>
      threadView(thread, {
        side,
        status,
        other: others.find((o) => sameId(o._id, side === "student" ? thread.mentor : thread.student)),
        unread: await unreadFor(thread, side, user._id),
        writable: await canWriteFamily(thread, user),
      })
    )
  );
  chats.sort((a, b) => new Date(b.lastMessageAt || 0) - new Date(a.lastMessageAt || 0));
  return { language: cleanLang(user.mentorship?.chatLanguage), languages: CHAT_LANGUAGES, chats };
}

/** Total unread messages, for the menu badge. */
export async function unreadCount(user) {
  const side = user.mentorship?.role === "mentor" ? "mentor" : "student";
  const threads = await MentorshipThread.find({ [side]: user._id }).lean();
  if (side === "student") {
    const memberOf = await Family.find({ status: "open", "members.user": user._id }).select("_id").lean();
    if (memberOf.length) threads.push(...(await MentorshipThread.find({ kind: "family", family: { $in: memberOf.map((f) => f._id) } }).lean()));
  }
  const counts = await Promise.all(threads.map((t) => unreadFor(t, side, user._id)));
  return counts.reduce((a, b) => a + b, 0);
}

export async function getChat(user, id, { after } = {}) {
  const { t, side } = await threadFor(user, id);
  const since = after && !Number.isNaN(Date.parse(after)) ? new Date(after) : null;
  const messages = await MentorshipMessage.find({ thread: t._id, ...(since ? { createdAt: { $gt: since } } : {}) })
    .sort({ createdAt: 1 })
    .limit(since ? 200 : 500)
    .lean();
  const { student, mentor, names } = await namesFor(t);
  const status = await programStatus(t);
  await markRead(t, side, user._id);
  return {
    chat: threadView(t, { side, status, other: side === "student" ? mentor : student, writable: await canWriteFamily(t, user) }),
    messages: messages.map((m) => messageView(m, { viewer: user._id, names })),
  };
}

async function addMessage(t, { sender, role, text, lang }) {
  const body = typeof text === "string" ? text.trim() : "";
  if (!body) throw fail(400, "Write a message first");
  if (body.length > MAX_MESSAGE) throw fail(400, `Messages can be up to ${MAX_MESSAGE} characters`);
  const recent = await MentorshipMessage.countDocuments({ sender, createdAt: { $gt: new Date(Date.now() - 60_000) } });
  if (recent >= PER_MINUTE) throw fail(429, "You're sending messages very quickly. Wait a moment and try again.");
  const flags = role === "moderator" ? [] : chatFlags(body);
  const m = await MentorshipMessage.create({ thread: t._id, sender, role, text: body, lang, flags, ...(flags.length ? { review: { status: "open" } } : {}) });
  await MentorshipThread.updateOne({ _id: t._id }, { $set: { lastMessageAt: m.createdAt, lastMessage: body.slice(0, 140) } });
  return m;
}

export async function sendMessage(user, id, body = {}) {
  const { t, side } = await threadFor(user, id);
  if (user.mentorship?.suspended) throw fail(403, "Your mentor role is suspended while the owners review it");
  const status = await programStatus(t);
  if (!OPEN[t.kind].includes(status)) throw fail(409, "This chat is closed because the program has ended");
  if (!(await canWriteFamily(t, user))) throw fail(409, "The family group opens for members while the host's mentorship and family plan are paid");
  const m = await addMessage(t, { sender: user._id, role: side, text: body.text, lang: cleanLang(user.mentorship?.chatLanguage) || cleanLang(body.lang) });
  await markRead(t, side, user._id);
  const { names } = await namesFor(t);
  return { message: messageView(m, { viewer: user._id, names }) };
}

export async function setLanguage(user, body = {}) {
  const lang = cleanLang(body.language);
  if (!lang) throw fail(400, "Choose a language from the list");
  await User.updateOne({ _id: user._id }, { $set: { "mentorship.chatLanguage": lang } });
  return { language: lang };
}

// ---------- Moderators (admins) ----------
const log = (actor, target, action, { enrolment, hpdm, family, reason }) =>
  MentorshipLog.create({ actor, target, action, enrolment, hpdm, family, reason, at: new Date() });
const refOf = (t) => (t.kind === "hpdm" ? { hpdm: t.ref } : { enrolment: t.ref, ...(t.family ? { family: t.family } : {}) });

export async function flaggedMessages({ status = "open" } = {}) {
  const q = status === "all" ? { flags: { $exists: true, $ne: [] } } : { "review.status": status === "reviewed" ? { $in: ["cleared", "actioned"] } : "open" };
  const list = await MentorshipMessage.find(q).sort({ createdAt: -1 }).limit(200).lean();
  const threads = await MentorshipThread.find({ _id: { $in: [...new Set(list.map((m) => String(m.thread)))] } }).lean();
  const users = await User.find({ _id: { $in: [...new Set(list.map((m) => String(m.sender)))] } }).select("firstName lastName username").lean();
  return {
    messages: list.map((m) => {
      const t = threads.find((x) => sameId(x._id, m.thread));
      return {
        id: m._id,
        chat: m.thread,
        program: PROGRAM_NAMES[t?.kind] || "General mentorship",
        sender: personName(users.find((u) => sameId(u._id, m.sender))),
        role: m.role,
        text: m.text,
        at: m.createdAt,
        flags: (m.flags || []).map((f) => FLAG_LABELS[f] || f),
        review: m.review?.status || "open",
        note: m.review?.note || "",
      };
    }),
  };
}

export async function moderateChat(admin, id) {
  checkId(id);
  const t = await MentorshipThread.findById(id);
  if (!t) throw fail(404, "Chat not found");
  const messages = await MentorshipMessage.find({ thread: t._id }).sort({ createdAt: 1 }).limit(1000).lean();
  const { student, mentor, names } = await namesFor(t);
  await log(admin._id, t.student, "chat-opened", { ...refOf(t), reason: "Opened the chat to moderate it" });
  return {
    chat: {
      id: t._id,
      program: PROGRAM_NAMES[t.kind],
      student: t.kind === "family" ? `${personName(student)}'s family` : personName(student),
      mentor: personName(mentor),
      status: await programStatus(t),
    },
    messages: messages.map((m) => ({ ...messageView(m, { viewer: admin._id, names, moderator: true }), note: m.review?.note || "" })),
  };
}

export async function reviewMessage(admin, id, body = {}) {
  checkId(id);
  const status = ["cleared", "actioned"].includes(body.status) ? body.status : null;
  if (!status) throw fail(400, "Choose cleared or action taken");
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1000) : "";
  if (status === "actioned" && !note) throw fail(400, "Write what action was taken");
  const m = await MentorshipMessage.findById(id);
  if (!m || !m.flags?.length) throw fail(404, "Flagged message not found");
  const t = await MentorshipThread.findById(m.thread);
  await MentorshipMessage.updateOne({ _id: m._id }, { $set: { review: { status, by: admin._id, at: new Date(), note } } });
  await log(admin._id, m.sender, "chat-flag-reviewed", { ...refOf(t), reason: `${status === "cleared" ? "Cleared" : "Action taken"}${note ? `: ${note}` : ""}` });
  return { ok: true };
}

export async function moderatorMessage(admin, id, body = {}) {
  checkId(id);
  const t = await MentorshipThread.findById(id);
  if (!t) throw fail(404, "Chat not found");
  const m = await addMessage(t, { sender: admin._id, role: "moderator", text: body.text, lang: "en" });
  await log(admin._id, t.student, "chat-moderator-message", { ...refOf(t), reason: m.text.slice(0, 300) });
  const { names } = await namesFor(t);
  return { message: messageView(m, { viewer: admin._id, names, moderator: true }) };
}
