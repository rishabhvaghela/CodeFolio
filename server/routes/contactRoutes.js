
const express = require("express");
const rateLimit = require("express-rate-limit");

const router = express.Router();

const {
    sendContactMessage,
    sendPlatformContactMessage
} = require("../controllers/contactController");

// Rate limiter for portfolio contact messages
const portfolioContactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many messages. Please try again later."
    }
});

// Rate limiter for CodeFolio support messages
const platformContactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many messages. Please try again later."
    }
});

// Existing portfolio contact endpoint
router.post(
    "/:username",
    portfolioContactLimiter,
    sendContactMessage
);

// New CodeFolio Contact Us endpoint
router.post(
    "/",
    platformContactLimiter,
    sendPlatformContactMessage
);

module.exports = router;
