// utils/profilePhoto.js
// Where a member's profile picture lives, as a link the site can show.
//   Stored in the database (current):  /api/users/photo/<userId>?v=<time>
//   Old uploads on the server's disk:   /uploads/<file>  (lost whenever the server restarts;
//                                       shown only while the file is still there)
//   Nothing usable:                     the default avatar
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const UPLOADS = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "uploads");
export const DEFAULT_AVATAR = "/uploads/default-avatar.png";
export const MAX_PHOTO_BYTES = 1024 * 1024; // the site sends ~50 KB squares; 1 MB is plenty

export const photoPath = (userId, version = Date.now()) => `/api/users/photo/${userId}?v=${version}`;

const isDefault = (src) => /default-avatar/i.test(src);
const uploadExists = (src) => {
  const name = path.basename(src.split("?")[0]);
  return Boolean(name) && fs.existsSync(path.join(UPLOADS, name));
};

/** The member's own picture as a site path, or null (no picture, default avatar, or a lost file). */
export function ownPhoto(user) {
  let src = typeof user?.profileImage === "string" ? user.profileImage.trim() : "";
  if (!src || isDefault(src)) return null;
  // Older records may hold a full URL to this server's uploads.
  const m = src.match(/^https?:\/\/[^/]+(\/(?:uploads|api\/users\/photo)\/.+)$/i);
  if (m) src = m[1];
  if (src.startsWith("/api/users/photo/")) return src;
  if (src.startsWith("/uploads/")) return uploadExists(src) ? src : null;
  if (!src.includes("/")) return uploadExists(src) ? `/uploads/${src}` : null; // bare file name
  return /^https:\/\//i.test(src) ? src : null; // a picture hosted elsewhere
}

/** Full link for API responses: the member's picture, or the default avatar. */
export function profileImageUrl(user, baseUrl) {
  const own = ownPhoto(user);
  if (own && /^https?:\/\//i.test(own)) return own;
  return `${baseUrl}${own || DEFAULT_AVATAR}`;
}

/** JPEG or PNG, judged by the file's first bytes (not its name or declared type). */
export function imageType(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 8) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  return null;
}
