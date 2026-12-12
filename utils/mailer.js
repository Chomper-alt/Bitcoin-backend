// utils/mailer.js
// Sends plain notification emails from the site's account (EMAIL_USER / EMAIL_PASS, as for
// password resets). A failed email never blocks the action that triggered it: the same
// information is always shown on the site.
import nodemailer from "nodemailer";

let transporter = null;
const configured = () => Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

export const clientUrl = () => (process.env.CLIENT_URL || "https://metaxtrader.com").replace(/\/$/, "");

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Send `lines` (plain text paragraphs) and an optional link. Returns true if it was sent. */
export async function sendNotice(to, subject, lines, link) {
  if (!to || !configured()) return false;
  try {
    transporter ||= nodemailer.createTransport({ service: "gmail", auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } });
    const paragraphs = lines.map((l) => `<p>${escape(l)}</p>`).join("");
    const button = link ? `<p><a href="${escape(link.url)}">${escape(link.label)}</a></p>` : "";
    await transporter.sendMail({
      to,
      from: process.env.EMAIL_USER,
      subject,
      text: [...lines, ...(link ? [`${link.label}: ${link.url}`] : [])].join("\n\n"),
      html: paragraphs + button,
    });
    return true;
  } catch (err) {
    console.error("Email not sent:", subject, err.message);
    return false;
  }
}
