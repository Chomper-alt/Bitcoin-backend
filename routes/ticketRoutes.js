// routes/ticketRoutes.js
import express from "express";
import Ticket from "../models/Ticket.js";

const router = express.Router();

// POST /api/tickets
router.post("/", async (req, res) => {
  const { name, email, issue } = req.body;
  if (!name || !email || !issue) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const ticket = await Ticket.create({ name, email, issue, status: "open" });
    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
