
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        templateId: {
            type: String,
            default: "minimalist",
        },

        // Email verification
        // Default true preserves access for existing accounts.
        // New registrations will explicitly set this to false.
        isEmailVerified: {
            type: Boolean,
            default: true,
        },

        emailVerificationOTPHash: {
            type: String,
            default: undefined,
        },

        emailVerificationOTPExpires: {
            type: Date,
            default: undefined,
        },

        emailVerificationAttempts: {
            type: Number,
            default: 0,
        },

        emailVerificationLastSentAt: {
            type: Date,
            default: undefined,
        },

        // Password reset
        resetPasswordToken: {
            type: String,
            default: undefined,
        },

        resetPasswordExpires: {
            type: Date,
            default: undefined,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("User", userSchema);
