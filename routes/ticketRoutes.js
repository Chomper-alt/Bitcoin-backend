// routes/ticketRoutes.js
// Support tickets from the Support page (signed in or not). The owners read and reply in
// Admin > Tickets, and answer by email.
import express from "express";
import rateLimit from "express-rate-limit";
import Ticket from "../models/Ticket.js";

const router = express.Router();

// A public form: a few tickets per person per hour is plenty, and keeps spam out of the queue.
const ticketLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipFailedRequests: true, // a typo or a refused message doesn't use up the allowance
  message: { message: "You've sent several tickets in the last hour. Please wait for a reply before sending more." },
});

const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// POST /api/tickets
router.post("/", ticketLimiter, async (req, res) => {
  const name = text(req.body?.name, 100);
  const email = text(req.body?.email, 200).toLowerCase();
  const issue = text(req.body?.issue, 4000);
  if (!name || !email || !issue) {
    return res.status(400).json({ message: "Please fill in your name, email and message." });
  }
  if (!EMAIL.test(email)) return res.status(400).json({ message: "Please enter a valid email address so we can reply." });
  if (issue.length < 10) return res.status(400).json({ message: "Please tell us a little more about the problem." });

  try {
    const ticket = await Ticket.create({ name, email, issue, status: "open" });
    res.status(201).json({ id: ticket._id, status: ticket.status });
  } catch (err) {
    console.error("Ticket error:", err);
    res.status(500).json({ message: "Your ticket couldn't be saved. Please try again." });
  }
});

export default router;
