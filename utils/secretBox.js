// utils/secretBox.js
// Encrypts mentors' read-only exchange keys at rest (AES-256-GCM), so the record can be
// re-checked later. The encryption key comes from MENTOR_KEYS_SECRET (32 bytes, as 64 hex
// characters), set in the hosting provider and never committed. Without it, keys are used once
// for the check and not stored.
import crypto from "node:crypto";

const masterKey = () => {
  const hex = (process.env.MENTOR_KEYS_SECRET || "").trim();
  return /^[0-9a-fA-F]{64}$/.test(hex) ? Buffer.from(hex, "hex") : null;
};

export const canStoreSecrets = () => Boolean(masterKey());

export function seal(value) {
  const key = masterKey();
  if (!key) return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64"), cipher.getAuthTag().toString("base64"), data.toString("base64")].join(".");
}

export function open(sealed) {
  const key = masterKey();
  if (!key || !sealed) return null;
  try {
    const [v, iv, tag, data] = String(sealed).split(".");
    if (v !== "v1") return null;
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "base64"));
    decipher.setAuthTag(Buffer.from(tag, "base64"));
    return JSON.parse(Buffer.concat([decipher.update(Buffer.from(data, "base64")), decipher.final()]).toString("utf8"));
  } catch {
    return null;
  }
}
