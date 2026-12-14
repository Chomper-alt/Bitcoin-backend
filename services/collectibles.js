// services/collectibles.js
// The catalogue's NFT section: digital collectibles recorded on MetaTrader X. They are not
// blockchain tokens, have no cash value and can't be resold or passed between members. Members
// buy them through the shop cart (Bitcoin invoice) or receive them as gifts from the owners.
// Each collectible has an edition size set by the owners (or unlimited); every copy is numbered
// and has a unique ID, an owner and a history. A member owns at most one copy of each.
import mongoose from "mongoose";
import Collectible, { RARITIES } from "../models/Collectible.js";
import CollectibleCopy from "../models/CollectibleCopy.js";
import AcademyInvoice from "../models/AcademyInvoice.js";
import User from "../models/User.js";

const fail = (status, message) => Object.assign(new Error(message), { status });
const sameId = (a, b) => String(a) === String(b);
const validId = (id) => mongoose.isValidObjectId(id);
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const personName = (u) => (u ? `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.username : "Unknown");

export const NFT_PREFIX = "nft:";
export const isNftItem = (id) => typeof id === "string" && id.startsWith(NFT_PREFIX);
const nftId = (item) => item.slice(NFT_PREFIX.length);

const imageUrl = (c) => (c.imageVersion ? `/api/catalogue/collectibles/${c._id}/image?v=${c.imageVersion}` : null);
const uidFor = (c, serial) => `MTX-${String(c._id).slice(-6).toUpperCase()}-${String(serial).padStart(4, "0")}`;
const LIST_FIELDS = "-image.data";

function view(c, { copy = null, admin = false } = {}) {
  const limited = c.editionSize != null;
  return {
    id: c._id,
    item: `${NFT_PREFIX}${c._id}`,
    slug: c.slug,
    name: c.name,
    description: c.description || "",
    rarity: c.rarity,
    priceUsd: c.priceUsd,
    forSale: Boolean(c.forSale),
    editionSize: limited ? c.editionSize : null,
    minted: c.minted || 0,
    remaining: limited ? Math.max(0, c.remaining ?? 0) : null,
    soldOut: limited && (c.remaining ?? 0) <= 0,
    status: c.status,
    image: imageUrl(c),
    owned: copy ? { serial: copy.serial, uid: copy.uid, at: copy.acquired?.at, how: copy.acquired?.how } : null,
    ...(admin ? { createdAt: c.createdAt, updatedAt: c.updatedAt, hasImage: Boolean(c.imageVersion) } : {}),
  };
}

async function ownedCopies(userId) {
  return CollectibleCopy.find({ owner: userId, status: "owned" }).lean();
}

// ---------- Members ----------
export async function listForMember(user) {
  const copies = await ownedCopies(user._id);
  const ownedIds = copies.map((c) => c.collectible);
  const list = await Collectible.find({ $or: [{ status: "live" }, { status: "retired", _id: { $in: ownedIds } }] })
    .select(LIST_FIELDS)
    .sort({ createdAt: -1 })
    .lean();
  return {
    rarities: RARITIES,
    collectibles: list.map((c) => view(c, { copy: copies.find((x) => sameId(x.collectible, c._id)) })),
  };
}

export async function getForMember(user, idOrSlug) {
  const c = await Collectible.findOne(validId(idOrSlug) ? { _id: idOrSlug } : { slug: String(idOrSlug) }).select(LIST_FIELDS).lean();
  if (!c || c.status === "draft") throw fail(404, "Collectible not found");
  const copy = await CollectibleCopy.findOne({ collectible: c._id, owner: user._id, status: "owned" }).lean();
  if (c.status === "retired" && !copy) throw fail(404, "Collectible not found");
  const owners = await CollectibleCopy.countDocuments({ collectible: c._id, status: "owned" });
  return { collectible: { ...view(c, { copy }), owners } };
}

export async function myCollection(user) {
  const copies = await CollectibleCopy.find({ owner: user._id, status: "owned" }).sort({ "acquired.at": -1 }).lean();
  const list = await Collectible.find({ _id: { $in: copies.map((c) => c.collectible) } }).select(LIST_FIELDS).lean();
  return {
    copies: copies
      .map((copy) => {
        const c = list.find((x) => sameId(x._id, copy.collectible));
        if (!c) return null;
        return {
          uid: copy.uid,
          serial: copy.serial,
          how: copy.acquired.how,
          at: copy.acquired.at,
          note: copy.acquired.how === "gift" ? copy.acquired.note || "" : "",
          collectible: view(c, { copy }),
          // The member's own history: purchases and gifts, without other people's details.
          history: (copy.history || []).map((h) => ({ event: h.event, at: h.at, note: h.event === "gifted" ? h.note || "" : "" })),
        };
      })
      .filter(Boolean),
  };
}

export async function image(id) {
  if (!validId(id)) throw fail(404, "Not found");
  const c = await Collectible.findById(id).select("image status").lean();
  if (!c?.image?.data) throw fail(404, "Not found");
  return { data: Buffer.from(c.image.data.buffer || c.image.data), contentType: c.image.contentType || "image/png" };
}

// ---------- Copies ----------
/** Hand out the next numbered copy. Throws 409 if the member has one already or none are left. */
async function mint(collectibleId, owner, { how, invoice = null, by = null, note = "", allowRetired = false }) {
  if (await CollectibleCopy.exists({ collectible: collectibleId, owner, status: "owned" })) throw fail(409, "Already owns this collectible");
  const statuses = allowRetired ? ["live", "retired", "draft"] : ["live"];
  const before = await Collectible.findById(collectibleId).select(LIST_FIELDS).lean();
  if (!before) throw fail(404, "Collectible not found");
  const limited = before.editionSize != null;
  const c = await Collectible.findOneAndUpdate(
    { _id: collectibleId, status: { $in: statuses }, ...(limited ? { remaining: { $gt: 0 } } : { remaining: null }) },
    { $inc: limited ? { minted: 1, remaining: -1 } : { minted: 1 } },
    { new: true }
  );
  if (!c) throw fail(409, limited ? "Sold out" : "This collectible isn't available");
  const now = new Date();
  const event = { event: how === "gift" ? "gifted" : "purchased", to: owner, by, invoice, note, at: now };
  return CollectibleCopy.create({
    collectible: c._id,
    serial: c.minted,
    uid: uidFor(c, c.minted),
    owner,
    acquired: { how, invoice, by, note, at: now },
    history: [event],
  });
}

/** Check a cart's collectibles before an invoice is made. Returns { id, label, priceUsd } for each. */
export async function priceCartCollectibles(user, items) {
  const ids = items.map(nftId);
  if (ids.some((id) => !validId(id))) throw fail(400, "Choose items from the catalogue");
  const list = await Collectible.find({ _id: { $in: ids } }).select(LIST_FIELDS).lean();
  const owned = await ownedCopies(user._id);
  return ids.map((id) => {
    const c = list.find((x) => sameId(x._id, id));
    if (!c || c.status !== "live" || !c.forSale || !(c.priceUsd > 0)) throw fail(400, "One of the collectibles in your cart isn't for sale any more");
    if (c.editionSize != null && (c.remaining ?? 0) <= 0) throw fail(409, `${c.name} is sold out`);
    if (owned.some((o) => sameId(o.collectible, c._id))) throw fail(409, `You already own ${c.name}`);
    return { id: `${NFT_PREFIX}${c._id}`, label: c.name, priceUsd: c.priceUsd };
  });
}

/** When a shop invoice is paid: hand out each collectible in it. Safe to run more than once. */
export async function deliverCollectibles(invoice) {
  for (const item of (invoice.shopItems || []).filter(isNftItem)) {
    const id = nftId(item);
    if (await CollectibleCopy.exists({ collectible: id, "acquired.invoice": invoice._id })) continue;
    try {
      await mint(id, invoice.user, { how: "purchase", invoice: invoice._id });
    } catch (err) {
      if (!err.status) throw err;
      // Sold out (or already owned) by the time the payment confirmed: flag it for a refund.
      const c = await Collectible.findById(id).select("name priceUsd").lean();
      await AcademyInvoice.updateOne(
        { _id: invoice._id },
        { $push: { shopIssues: { item, name: c?.name || item, priceUsd: c?.priceUsd ?? null, reason: err.message, at: new Date(), resolved: false } } }
      );
    }
  }
}

// ---------- Owners (admins) ----------
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 70) || "collectible";

async function uniqueSlug(name, exceptId = null) {
  const base = slugify(name);
  for (let i = 0; i < 50; i++) {
    const slug = i ? `${base}-${i + 1}` : base;
    const other = await Collectible.findOne({ slug }).select("_id").lean();
    if (!other || (exceptId && sameId(other._id, exceptId))) return slug;
  }
  return `${base}-${Date.now()}`;
}

function cleanFields(body, { partial = false } = {}) {
  const out = {};
  if (!partial || body.name !== undefined) {
    const name = text(body.name, 80);
    if (name.length < 2) throw fail(400, "Give the collectible a name");
    out.name = name;
  }
  if (!partial || body.description !== undefined) out.description = text(body.description, 1500);
  if (!partial || body.rarity !== undefined) {
    if (!RARITIES.includes(body.rarity)) throw fail(400, "Choose a rarity");
    out.rarity = body.rarity;
  }
  if (!partial || body.forSale !== undefined) out.forSale = body.forSale === true || body.forSale === "true";
  if (!partial || body.priceUsd !== undefined) {
    const price = Number(body.priceUsd || 0);
    if (!Number.isFinite(price) || price < 0 || price > 100000) throw fail(400, "Enter a price between $0 and $100,000");
    out.priceUsd = Math.round(price * 100) / 100;
  }
  if (!partial || body.editionSize !== undefined) {
    const raw = body.editionSize;
    if (raw === null || raw === "" || raw === "unlimited") out.editionSize = null;
    else {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 1 || n > 100000) throw fail(400, "Edition size must be a whole number from 1 to 100,000, or unlimited");
      out.editionSize = n;
    }
  }
  return out;
}

function setImage(doc, file) {
  if (!file) return {};
  return { image: { data: file.buffer, contentType: file.mimetype, size: file.size }, imageVersion: Date.now() };
}

export async function adminList() {
  const list = await Collectible.find({}).select(LIST_FIELDS).sort({ createdAt: -1 }).lean();
  const issues = await AcademyInvoice.find({ "shopIssues.0": { $exists: true } }).select("user shopIssues receiptNumber paidAt").lean();
  const users = await User.find({ _id: { $in: issues.map((i) => i.user) } }).select("firstName lastName username email").lean();
  return {
    rarities: RARITIES,
    collectibles: list.map((c) => view(c, { admin: true })),
    // Paid for but not delivered (sold out first): refund these from the owners' wallet.
    issues: issues.flatMap((inv) =>
      inv.shopIssues
        .filter((x) => !x.resolved)
        .map((x) => ({
          invoice: inv._id,
          receipt: inv.receiptNumber,
          paidAt: inv.paidAt,
          member: personName(users.find((u) => sameId(u._id, inv.user))),
          email: users.find((u) => sameId(u._id, inv.user))?.email,
          item: x.item,
          name: x.name,
          priceUsd: x.priceUsd,
          reason: x.reason,
        }))
    ),
  };
}

export async function adminCreate(admin, body = {}, file = null) {
  const fields = cleanFields(body);
  if (fields.forSale && !(fields.priceUsd > 0)) throw fail(400, "Collectibles for sale need a price");
  const c = await Collectible.create({
    ...fields,
    slug: await uniqueSlug(fields.name),
    remaining: fields.editionSize,
    minted: 0,
    status: "draft",
    createdBy: admin._id,
    ...setImage(null, file),
  });
  return { collectible: view(c.toObject ? c.toObject() : c, { admin: true }) };
}

export async function adminUpdate(admin, id, body = {}, file = null) {
  if (!validId(id)) throw fail(404, "Collectible not found");
  const c = await Collectible.findById(id).select(LIST_FIELDS);
  if (!c) throw fail(404, "Collectible not found");
  const fields = cleanFields(body, { partial: true });
  const forSale = fields.forSale ?? c.forSale;
  const price = fields.priceUsd ?? c.priceUsd;
  if (forSale && !(price > 0)) throw fail(400, "Collectibles for sale need a price");
  const set = { ...fields };
  if (fields.name && fields.name !== c.name) set.slug = await uniqueSlug(fields.name, c._id);
  if (fields.editionSize !== undefined) {
    if (fields.editionSize != null && fields.editionSize < (c.minted || 0)) throw fail(400, `${c.minted} copies are already out: the edition can't be smaller than that`);
    set.remaining = fields.editionSize == null ? null : fields.editionSize - (c.minted || 0);
  }
  Object.assign(set, setImage(c, file));
  await Collectible.updateOne({ _id: c._id }, { $set: set });
  const fresh = await Collectible.findById(c._id).select(LIST_FIELDS).lean();
  return { collectible: view(fresh, { admin: true }) };
}

export async function adminSetStatus(admin, id, status) {
  if (!["draft", "live", "retired"].includes(status)) throw fail(400, "Unknown status");
  if (!validId(id)) throw fail(404, "Collectible not found");
  const c = await Collectible.findById(id).select(LIST_FIELDS).lean();
  if (!c) throw fail(404, "Collectible not found");
  if (status === "live" && !c.imageVersion) throw fail(400, "Add the artwork before putting it in the catalogue");
  if (status === "draft" && c.minted > 0) throw fail(400, "Members already own copies: retire it instead");
  await Collectible.updateOne({ _id: c._id }, { $set: { status } });
  return { collectible: view({ ...c, status }, { admin: true }) };
}

export async function adminGift(admin, id, body = {}) {
  if (!validId(id)) throw fail(404, "Collectible not found");
  const who = text(body.member, 120);
  if (!who) throw fail(400, "Enter the member's username or email");
  const member = await User.findOne({ $or: [{ username: who }, { email: who.toLowerCase() }] }).select("_id firstName lastName username").lean();
  if (!member) throw fail(404, "No member with that username or email");
  const note = text(body.note, 500);
  try {
    const copy = await mint(id, member._id, { how: "gift", by: admin._id, note, allowRetired: true });
    return { copy: { uid: copy.uid, serial: copy.serial, owner: personName(member) } };
  } catch (err) {
    if (err.status === 409 && err.message === "Already owns this collectible") throw fail(409, `${personName(member)} already owns this collectible`);
    throw err;
  }
}

export async function adminCopies(id) {
  if (!validId(id)) throw fail(404, "Collectible not found");
  const copies = await CollectibleCopy.find({ collectible: id }).sort({ serial: 1 }).lean();
  const users = await User.find({ _id: { $in: [...copies.map((c) => c.owner), ...copies.map((c) => c.acquired.by).filter(Boolean)] } }).select("firstName lastName username email").lean();
  const who = (uid) => users.find((u) => sameId(u._id, uid));
  return {
    copies: copies.map((c) => ({
      id: c._id,
      uid: c.uid,
      serial: c.serial,
      status: c.status,
      owner: personName(who(c.owner)),
      email: who(c.owner)?.email,
      how: c.acquired.how,
      at: c.acquired.at,
      giftedBy: c.acquired.by ? personName(who(c.acquired.by)) : null,
      note: c.acquired.note || "",
      history: c.history || [],
    })),
  };
}

export async function adminRevoke(admin, copyId, body = {}) {
  if (!validId(copyId)) throw fail(404, "Copy not found");
  const reason = text(body.reason, 500);
  if (reason.length < 3) throw fail(400, "Write why this copy is being removed");
  const copy = await CollectibleCopy.findById(copyId).lean();
  if (!copy || copy.status !== "owned") throw fail(404, "Copy not found");
  await CollectibleCopy.updateOne(
    { _id: copy._id },
    { $set: { status: "revoked" }, $push: { history: { event: "revoked", by: admin._id, note: reason, at: new Date() } } }
  );
  return { ok: true };
}

export async function adminResolveIssue(admin, invoiceId, item) {
  if (!validId(invoiceId)) throw fail(404, "Not found");
  const inv = await AcademyInvoice.findById(invoiceId);
  if (!inv) throw fail(404, "Not found");
  const issue = (inv.shopIssues || []).find((x) => x.item === item && !x.resolved);
  if (!issue) throw fail(404, "Not found");
  issue.resolved = true;
  await inv.save();
  return { ok: true };
}
