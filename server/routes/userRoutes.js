
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/profileImageUpload");
const resumeUpload = require("../middleware/resumeUpload");

const {
    getProfile,
    updateProfile
} = require("../controllers/profileController");

const {
    getPortfolioProfile,
    updatePortfolioProfile,
    uploadProfileImage,
    uploadResume
} = require("../controllers/portfolioProfileController");

// Account profile routes
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Portfolio profile routes
router.get("/portfolio-profile", protect, getPortfolioProfile);
router.put("/portfolio-profile", protect, updatePortfolioProfile);

// Profile image upload
router.post(
    "/portfolio-profile/upload-image",
    protect,
    upload.single("profileImage"),
    uploadProfileImage
);

// Resume upload
router.post(
    "/portfolio-profile/upload-resume",
    protect,
    resumeUpload.single("resume"),
    uploadResume
);

module.exports = router;
