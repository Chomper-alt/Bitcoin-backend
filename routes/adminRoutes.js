 import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  getAllUsers,
  updateUserRole,
  suspendUser,
  deactivateUser,
  getAllTransactions,
  updateTransactionStatus,
  getAllSignalCodes,
  createSignalCode,
  toggleSignalCode,
  deleteSignalCode,
  getAdminStats,
  getAllTickets,
  replyTicket,
  closeTicket,
} from "../controllers/adminController.js";

const router = express.Router();

// ✅ All routes require admin access
router.use(protect, adminOnly);

// ----- USERS -----
router.get("/users", getAllUsers);
router.patch("/users/:id/role", updateUserRole);
router.patch("/users/:id/suspend", suspendUser);
router.patch("/users/:id/deactivate", deactivateUser);

// ----- TRANSACTIONS -----
router.get("/transactions", getAllTransactions);
router.patch("/transactions/:id", updateTransactionStatus);

// ----- TICKETS -----
router.get("/tickets", getAllTickets);
router.patch("/tickets/:id/reply", replyTicket);
router.put("/tickets/:id/close", closeTicket);

// ----- SIGNAL CODES -----
router.get("/signal-codes", getAllSignalCodes);
router.post("/signal-codes", createSignalCode);
router.patch("/signal-codes/:id/toggle", toggleSignalCode);
router.delete("/signal-codes/:id", deleteSignalCode);

// ----- OVERVIEW -----
router.get("/stats", getAdminStats);

export default router;
