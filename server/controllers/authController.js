
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { sendBrandedEmail } = require("../utils/mailer");

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;

        if (!name || !username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const cleanName = name.trim();
        const cleanUsername = username.trim().toLowerCase();
        const cleanEmail = email.trim().toLowerCase();

        if (cleanName.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Name must contain at least 2 characters",
            });
        }

        const usernameRegex = /^[a-z0-9_]{3,20}$/;

        if (!usernameRegex.test(cleanUsername)) {
            return res.status(400).json({
                success: false,
                message: "Username must be 3-20 characters and contain only letters, numbers or underscores",
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters",
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { email: cleanEmail },
                { username: cleanUsername },
            ],
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email or username already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: cleanName,
            username: cleanUsername,
            email: cleanEmail,
            password: hashedPassword,
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
                templateId: user.templateId,
            },
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email or username already exists",
            });
        }

        console.error("Registration Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during registration",
        });
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase(),
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
                templateId: user.templateId,
            },
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during login",
        });
    }
};


// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body || {};

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Please enter your email address",
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        const user = await User.findOne({ email: cleanEmail });

        // Use the same response whether the account exists or not.
        const successMessage =
            "If an account exists with this email, a password reset link will be sent.";

        if (!user) {
            return res.status(200).json({
                success: true,
                message: successMessage,
            });
        }

        // Generate a secure random token.
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Store only the SHA-256 hash in MongoDB.
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        const clientUrl = (
            process.env.CLIENT_URL || "http://localhost:5173"
        )
            .split(",")[0]
            .trim()
            .replace(/\/$/, "");

        const resetUrl = `${clientUrl}/reset-password/${resetToken}`;

        try {
            await sendBrandedEmail({
                to: user.email,
                subject: "Reset your CodeFolio password",
                preheader: "Use the secure link to reset your CodeFolio password.",
                eyebrow: "ACCOUNT SECURITY",
                title: "Reset your password",
                intro: "We received a request to reset the password for your CodeFolio account.",
                paragraphs: [
                    "Use the button below to choose a new password. For your security, this link expires in 15 minutes and can only be used once."
                ],
                button: {
                    label: "Reset password",
                    url: resetUrl
                },
                note: "If you did not request a password reset, you can ignore this email. Your current password will remain unchanged."
            });
        } catch (emailError) {
            // Do not leave an unusable reset token behind.
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;
            await user.save();

            throw emailError;
        }

        return res.status(200).json({
            success: true,
            message: successMessage,
        });

    } catch (error) {
        console.error("Forgot Password Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send reset email. Please try again later.",
        });
    }
};


// RESET PASSWORD
const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body || {};

        if (!password || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "New password is required",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters",
            });
        }

        // Hash the received token to compare with the stored hash.
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Password reset link is invalid or has expired",
            });
        }

        user.password = await bcrypt.hash(password, 12);

        // Make the reset link unusable after successful reset.
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password has been reset successfully. You can now log in.",
        });

    } catch (error) {
        console.error("Reset Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to reset password. Please try again.",
        });
    }
};


// CHANGE PASSWORD
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body || {};

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Both current and new passwords are required",
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "New password must contain at least 8 characters",
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from current password",
            });
        }

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            });
        }

        user.password = await bcrypt.hash(newPassword, 12);
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password changed successfully",
        });

    } catch (error) {
        console.error("Change Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to change password",
        });
    }
};


module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    changePassword,
};
