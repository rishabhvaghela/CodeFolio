
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    verifyEmailOTP,
    resendVerificationOTP,
    forgotPassword,
    resetPassword,
    changePassword,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Registration and login
router.post("/register", registerUser);
router.post("/login", loginUser);

// Email OTP verification
router.post("/verify-email", verifyEmailOTP);
router.post("/resend-verification-otp", resendVerificationOTP);

// Password reset
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// Change password (authenticated)
router.put("/change-password", protect, changePassword);

module.exports = router;
