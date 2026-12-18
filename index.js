import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import cors from "cors";
import connectDB from "./config/db.js";

import referralRoutes from "./routes/referralRoutes.js";
import vipRoutes from "./routes/vipRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/UserRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import cookieParser from "cookie-parser";

import mockMarketRoutes from "./routes/mockMarketRoutes.js";

import adminSignalRoutes from "./routes/adminSignalRoutes.js";
import signalRequestRoutes from "./routes/signalRequestRoutes.js";
import academyRoutes from "./routes/academyRoutes.js";
import mentorshipRoutes from "./routes/mentorshipRoutes.js";
import familyRoutes from "./routes/familyRoutes.js";
import practiceRoutes from "./routes/practiceRoutes.js";
import shopRoutes from "./routes/shopRoutes.js";
import replayRoutes from "./routes/replayRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import eventRoutes, { eventAdminRoutes } from "./routes/eventRoutes.js";
import overviewRoutes from "./routes/overviewRoutes.js";

import path from "path";
import { fileURLToPath } from "url";

import "./schedulers/academyPayments.js";
import "./schedulers/practiceOrders.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ---------------------------
// DATABASE
// ---------------------------
connectDB();

// ---------------------------
// MIDDLEWARE
// ---------------------------
app.use(express.json());
app.set("trust proxy", 1);

const allowedOrigins = [
  "https://metaxtrader.com",
  "https://www.metaxtrader.com",
  "http://localhost",
  "https://localhost",
  "capacitor://localhost",
  "ionic://localhost",
];

app.use(cors({
  origin(origin, callback) {
    // Allow server-to-server/mobile requests that do not send an Origin header,
    // plus the production site and Capacitor Android WebView origins.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

app.options(/.*/, cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));


app.use(
  helmet({
    crossOriginResourcePolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

app.use(cookieParser());
app.use(morgan("dev"));

// ---------------------------
// STATIC UPLOADS
// ---------------------------
app.use("/uploads", (req, res, next) => {
  const origin = req.headers.origin;

  if (!origin || allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin || "https://metaxtrader.com");
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader("Cross-Origin-Embedder-Policy", "unsafe-none");

  next();
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ---------------------------
// RATE LIMIT (AUTH ONLY)
// ---------------------------
const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: { message: "Too many attempts, try again in 1 minute." },
});

// Apply ONLY to login + register
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// ❗ DO NOT rate-limit anything else (trading, wallet, VIP, referrals, signals)

// ---------------------------
// ROUTES
// ---------------------------
app.use("/api/auth", authRoutes);
app.use("/api/referrals", referralRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vip", vipRoutes);
app.use("/api/users", userRoutes);
app.use("/api/mock", mockMarketRoutes);
app.use("/api/admin/signal", adminSignalRoutes);
app.use("/api/signals", signalRequestRoutes);
app.use("/api/academy", academyRoutes);
app.use("/api/mentorship", mentorshipRoutes);
app.use("/api/family", familyRoutes);
app.use("/api/practice", practiceRoutes);
app.use("/api/shop", shopRoutes);
app.use("/api/replay", replayRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/events/admin", eventAdminRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/overview", overviewRoutes);

// ---------------------------
// 404 HANDLER
// ---------------------------
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ---------------------------
// ERROR HANDLER
// ---------------------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// ---------------------------
// SERVER
// ---------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🔥 Server running on port ${PORT}`)
);
