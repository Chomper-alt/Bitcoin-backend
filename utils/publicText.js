// utils/publicText.js
// Text other members will read (mentor profiles, reviews) can't carry contact details:
// members talk only on the site, so no links, emails, phone numbers, social handles or messaging apps.
const fail = (status, message) => Object.assign(new Error(message), { status });

const CONTACT_PATTERNS = [
  /https?:\/\//i,
  /\bwww\./i,
  /\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/i,
  /(^|\s)@[a-z0-9_.]{3,}/i,
  /\b(t\.me|wa\.me|whats\s?app|telegram|snapchat|discord|instagram|tiktok|facebook)\b/i,
];

const hasPhoneNumber = (s) => (s.match(/[+\d][\d\s().-]{6,}\d/g) || []).some((m) => m.replace(/\D/g, "").length >= 9);

export const hasContactDetails = (value) => CONTACT_PATTERNS.some((re) => re.test(value)) || hasPhoneNumber(value);

/** Throws a 400 naming `label` when the text carries contact details. */
export function checkPublicText(value, label, why = "Students contact mentors only on the site.") {
  if (hasContactDetails(value)) {
    throw fail(400, `${label} can't include links, emails, phone numbers, social handles or messaging apps. ${why}`);
  }
}
