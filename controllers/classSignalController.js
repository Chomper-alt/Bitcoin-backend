import ClassSignal from "../models/classSignal.js";
import crypto from "crypto";

const classData = {
  Beginner: { duration: 30, min: 200, max: 300 },
  Bronze: { duration: 30, min: 100, max: 300 },
  Silver: { duration: 60, min: 200, max: 500 },
  Gold: { duration: 90, min: 400, max: 700 },
  Diamond: { duration: 120, min: 800, max: 1200 },
  Platinum: { duration: 180, min: 1100, max: 1700 },
  Eternal: { duration: 365, min: 2000, max: 3000 },
};

// Generate one-time signal code
export const createClassSignal = async (req, res) => {
  try {
    const { className } = req.body;
    if (!classData[className]) {
      return res.status(400).json({ message: "Invalid class name" });
    }

    const { duration, min, max } = classData[className];
    const code = crypto.randomBytes(6).toString("hex").toUpperCase(); // unique 12-char code

    const newSignal = await ClassSignal.create({
      className,
      duration,
      profitRange: { min, max },
      code,
      createdBy: req.user.id,
    });

    res.status(201).json(newSignal);
  } catch (err) {
    res.status(500).json({ message: "Error creating class signal", error: err.message });
  }
};

// Get all generated codes
export const getClassSignals = async (req, res) => {
  try {
    const signals = await ClassSignal.find().sort({ createdAt: -1 });
    res.json(signals);
  } catch (err) {
    res.status(500).json({ message: "Error fetching class signals" });
  }
};

// Mark signal as used
export const markSignalUsed = async (req, res) => {
  try {
    const { id } = req.params;
    const signal = await ClassSignal.findById(id);
    if (!signal) return res.status(404).json({ message: "Signal not found" });

    signal.isUsed = true;
    await signal.save();

    res.json({ message: "Signal marked as used", signal });
  } catch (err) {
    res.status(500).json({ message: "Error updating signal" });
  }
};

// Delete signal
export const deleteSignal = async (req, res) => {
  try {
    const { id } = req.params;
    await ClassSignal.findByIdAndDelete(id);
    res.json({ message: "Signal deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting signal" });
  }
};
