
const mongoose = require("mongoose");

const portfolioProfileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    fullName: {
        type: String,
        trim: true,
        default: ""
    },
    professionalTitle: {
        type: String,
        trim: true,
        default: ""
    },
    shortIntro: {
        type: String,
        trim: true,
        maxlength: 300,
        default: ""
    },
    profileImage: {
        type: String,
        trim: true,
        default: ""
    },
    bio: {
        type: String,
        trim: true,
        default: ""
    },
    location: {
        type: String,
        trim: true,
        default: ""
    },
    contactEmail: {
        type: String,
        trim: true,
        lowercase: true,
        default: ""
    },
    socialLinks: {
        github: { type: String, trim: true, default: "" },
        linkedin: { type: String, trim: true, default: "" },
        twitter: { type: String, trim: true, default: "" },
        website: { type: String, trim: true, default: "" }
    },
    resumeUrl: {
        type: String,
        trim: true,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("PortfolioProfile", portfolioProfileSchema);
