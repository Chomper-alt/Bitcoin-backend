import express from "express";
import {
  requestSignalCode,
  getAllSignalRequests,
  updateSignalRequestStatus,
} from "../controllers/signalRequestController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router(); 

// User requests
router.post("/request", protect, requestSignalCode);

// Admin: get all requests
router.get("/requests", protect, adminOnly, getAllSignalRequests);

// Admin: approve / reject
router.put("/requests/:id", protect, adminOnly, updateSignalRequestStatus);

export default router;

