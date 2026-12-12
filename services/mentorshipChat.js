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
const OPEN = {
  enrolment: ["planning", "proposed", "awaiting-payment", "active"],
  hpdm: ["planning", "proposed", "signing", "awaiting-payment", "active"],
};
// The chat is listed (read-only once closed) for these.
const LISTED = {
  enrolment: [...OPEN.enrolment, "ended", "cancelled"],
  hpdm: [...OPEN.hpdm, "ended", "cancelled", "withdrawn"],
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
  t.kind === "enrolment"
    ? (await MentorshipEnrolment.findById(t.ref).select("status").lean())?.status
    : (await HpdmProgram.findById(t.ref).select("status").lean())?.status;

/** Makes sure every teaching relationship the member is in has a chat. */
async function syncThreads(user) {
  const isMentor = user.mentorship?.role === "mentor";
  const me = isMentor ? "mentor" : "student";
  const [enrolments, programs] = await Promise.all([
    MentorshipEnrolment.find({ [me]: user._id, status: { $in: LISTED.enrolment } }).select("student mentor status").lean(),
    HpdmProgram.find({ [isMentor ? "review.mentor" : "student"]: user._id, status: { $in: LISTED.hpdm } }).select("student review status").lean(),
  ]);
  const wanted = [
    ...enrolments.map((e) => ({ kind: "enrolment", ref: e._id, student: e.student, mentor: e.mentor, status: e.status })),
    ...programs.filter((p) => p.review?.mentor).map((p) => ({ kind: "hpdm", ref: p._id, student: p.student, mentor: p.review.mentor, status: p.status })),
  ];
  const out = [];
  for (const w of wanted) {
    let t = await MentorshipThread.findOne({ kind: w.kind, ref: w.ref });
    // A closed program that never chatted doesn't need an empty chat.
    if (!t && !OPEN[w.kind].includes(w.status)) continue;
    if (!t) {
      try {
        t = await MentorshipThread.create({ kind: w.kind, ref: w.ref, student: w.student, mentor: w.mentor });
      } catch (err) {
        if (err.code !== 11000) throw err;
        t = await MentorshipThread.findOne({ kind: w.kind, ref: w.ref });
      }
    }
    out.push({ thread: t, status: w.status });
  }
  return out;
}

async function threadFor(user, id) {
  checkId(id);
  const t = await MentorshipThread.findById(id);
  if (!t) throw fail(404, "Chat not found");
  const side = sameId(t.student, user._id) ? "student" : sameId(t.mentor, user._id) ? "mentor" : null;
  if (!side) throw fail(404, "Chat not found");
  return { t, side };
}

function threadView(t, { side, status, other, unread = 0 }) {
  return {
    id: t._id,
    kind: t.kind,
    program: t.kind === "hpdm" ? "HPDM" : "General mentorship",
    me: side,
    canWrite: OPEN[t.kind].includes(status),
    status,
    other: other && {
      name: side === "student" ? shortName(other) : personName(other),
      role: side === "student" ? "Mentor" : "Student",
      photo: side === "student" ? mentorPhoto(other) : null,
    },
    lastMessage: t.lastMessage || "",
    lastMessageAt: t.lastMessageAt || null,
    unread,
  };
}

const unreadFor = (t, side) =>
  MentorshipMessage.countDocuments({
    thread: t._id,
    sender: { $ne: side === "student" ? t.student : t.mentor },
    ...(t[side === "student" ? "readStudent" : "readMentor"] ? { createdAt: { $gt: t[side === "student" ? "readStudent" : "readMentor"] } } : {}),
  });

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
  const users = await User.find({ _id: { $in: [t.student, t.mentor] } }).select("firstName lastName username mentorship profileImage").lean();
  const student = users.find((u) => sameId(u._id, t.student));
  const mentor = users.find((u) => sameId(u._id, t.mentor));
  return { student, mentor, names: { [String(t.student)]: personName(student), [String(t.mentor)]: shortName(mentor) } };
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
      threadView(thread, { side, status, other: others.find((o) => sameId(o._id, side === "student" ? thread.mentor : thread.student)), unread: await unreadFor(thread, side) })
    )
  );
  chats.sort((a, b) => new Date(b.lastMessageAt || 0) - new Date(a.lastMessageAt || 0));
  return { language: cleanLang(user.mentorship?.chatLanguage), languages: CHAT_LANGUAGES, chats };
}

/** Total unread messages, for the menu badge. */
export async function unreadCount(user) {
  const side = user.mentorship?.role === "mentor" ? "mentor" : "student";
  const threads = await MentorshipThread.find({ [side]: user._id }).lean();
  const counts = await Promise.all(threads.map((t) => unreadFor(t, side)));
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
  await MentorshipThread.updateOne({ _id: t._id }, { $set: { [side === "student" ? "readStudent" : "readMentor"]: new Date() } });
  return {
    chat: threadView(t, { side, status, other: side === "student" ? mentor : student }),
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
  const m = await addMessage(t, { sender: user._id, role: side, text: body.text, lang: cleanLang(user.mentorship?.chatLanguage) || cleanLang(body.lang) });
  await MentorshipThread.updateOne({ _id: t._id }, { $set: { [side === "student" ? "readStudent" : "readMentor"]: new Date() } });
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
const log = (actor, target, action, { enrolment, hpdm, reason }) =>
  MentorshipLog.create({ actor, target, action, enrolment, hpdm, reason, at: new Date() });
const refOf = (t) => (t.kind === "hpdm" ? { hpdm: t.ref } : { enrolment: t.ref });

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
        program: t?.kind === "hpdm" ? "HPDM" : "General mentorship",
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
      program: t.kind === "hpdm" ? "HPDM" : "General mentorship",
      student: personName(student),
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
