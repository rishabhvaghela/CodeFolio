
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    imageUpload,
    resumeUpload
} = require("../middleware/cloudinaryUpload");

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

// Basic user profile
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Portfolio profile
router.get("/portfolio-profile", protect, getPortfolioProfile);
router.put("/portfolio-profile", protect, updatePortfolioProfile);

// Cloudinary uploads
router.post(
    "/portfolio-profile/upload-image",
    protect,
    imageUpload.single("profileImage"),
    uploadProfileImage
);

router.post(
    "/portfolio-profile/upload-resume",
    protect,
    resumeUpload.single("resume"),
    uploadResume
);

module.exports = router;
