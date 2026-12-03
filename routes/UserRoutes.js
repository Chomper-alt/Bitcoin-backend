import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { singlePhoto } from "../middleware/uploadMiddleware.js";
import { redeemSignalCode } from "../controllers/signalRedemptionController.js";

import {
  getMe,
  updateTheme,
  uploadProfileImage,
  getProfilePhoto,
  changePassword,
  requestPhoneChange,
  verifyPhoneChange,
  requestPasswordReset,
  resetPasswordWithToken,
} from "../controllers/UserController.js";

const router = express.Router();

router.get("/me", protect, getMe);

// settings endpoints (PATCH)
router.patch("/settings/theme", protect, updateTheme);
router.patch("/settings/profile-image", protect, singlePhoto("photo"), uploadProfileImage);
router.get("/photo/:userId", getProfilePhoto);
router.patch("/settings/password", protect, changePassword);

//signal code redemtion
router.post("/redeem-signal", protect, redeemSignalCode);
// number reset routes
router.post("/settings/phone-request", protect, requestPhoneChange);
router.post("/settings/phone-verify/:token", verifyPhoneChange);

// password reset routes
router.post("/settings/password-reset-request", requestPasswordReset);
router.post("/settings/password-reset/:token", resetPasswordWithToken);

export default router;
