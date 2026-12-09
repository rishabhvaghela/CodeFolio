
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { sendBrandedEmail } = require("../utils/mailer");

const OTP_EXPIRY_MS = 10 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

// Generate and store a hashed OTP, then send it by email.
const sendVerificationOTP = async (user) => {
    const otp = crypto.randomInt(100000, 1000000).toString();

    user.emailVerificationOTPHash = crypto
        .createHash("sha256")
        .update(otp)
        .digest("hex");

    user.emailVerificationOTPExpires = new Date(
        Date.now() + OTP_EXPIRY_MS
    );

    user.emailVerificationAttempts = 0;
    user.emailVerificationLastSentAt = new Date();

    await user.save();

    await sendBrandedEmail({
        to: user.email,
        subject: "Verify your CodeFolio email address",
        preheader: "Your CodeFolio verification code is ready.",
        eyebrow: "EMAIL VERIFICATION",
        title: "Verify your email address",
        intro: `Hello ${user.name},`,
        paragraphs: [
            "Use the verification code below to activate your CodeFolio account.",
            "This code expires in 10 minutes. Do not share it with anyone."
        ],
        details: [
            {
                label: "Verification code",
                value: otp
            }
        ],
        note: "If you did not create a CodeFolio account, you can ignore this email."
    });
};


// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { name, username, email, password } = req.body || {};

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

        if (typeof password !== "string" || password.length < 8) {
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
            isEmailVerified: false,
        });

        let emailSent = true;

        try {
            await sendVerificationOTP(user);
        } catch (emailError) {
            emailSent = false;
            console.error(
                "Verification Email Error:",
                emailError.message
            );
        }

        return res.status(201).json({
            success: true,
            message: emailSent
                ? "Registration successful. Please check your email for the verification code."
                : "Account created, but the verification email could not be sent. Please request a new code.",
            emailSent,
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
                templateId: user.templateId,
                isEmailVerified: user.isEmailVerified,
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


// VERIFY EMAIL OTP
const verifyEmailOTP = async (req, res) => {
    try {
        const { email, otp } = req.body || {};

        if (
            !email ||
            typeof email !== "string" ||
            !otp ||
            typeof otp !== "string" ||
            !/^\d{6}$/.test(otp)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email and 6-digit OTP",
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        const user = await User.findOne({ email: cleanEmail });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Account not found. Please register first.",
            });
        }

        if (user.isEmailVerified !== false) {
            return res.status(200).json({
                success: true,
                message: "Email is already verified. You can log in.",
            });
        }

        if (!user.emailVerificationOTPHash) {
            return res.status(400).json({
                success: false,
                message: "No active verification code. Please request a new one.",
            });
        }

        if (
            !user.emailVerificationOTPExpires ||
            user.emailVerificationOTPExpires.getTime() <= Date.now()
        ) {
            return res.status(400).json({
                success: false,
                message: "Verification code has expired. Please request a new one.",
            });
        }

        if (user.emailVerificationAttempts >= MAX_OTP_ATTEMPTS) {
            return res.status(429).json({
                success: false,
                message: "Too many incorrect attempts. Please request a new code.",
            });
        }

        const submittedHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        const storedHash = user.emailVerificationOTPHash;

        const isMatch = crypto.timingSafeEqual(
            Buffer.from(submittedHash, "hex"),
            Buffer.from(storedHash, "hex")
        );

        if (!isMatch) {
            user.emailVerificationAttempts += 1;

            await user.save();

            const remainingAttempts = Math.max(
                0,
                MAX_OTP_ATTEMPTS - user.emailVerificationAttempts
            );

            return res.status(400).json({
                success: false,
                message: remainingAttempts > 0
                    ? `Incorrect verification code. ${remainingAttempts} attempt(s) remaining.`
                    : "Too many incorrect attempts. Please request a new code.",
                remainingAttempts,
            });
        }

        // Activate the account and make the OTP unusable.
        user.isEmailVerified = true;
        user.emailVerificationOTPHash = undefined;
        user.emailVerificationOTPExpires = undefined;
        user.emailVerificationAttempts = 0;
        user.emailVerificationLastSentAt = undefined;

        await user.save();

        // Welcome email is sent after successful verification.
        try {
            await sendBrandedEmail({
                to: user.email,
                subject: "Welcome to CodeFolio!",
                preheader: "Your CodeFolio account is now verified.",
                eyebrow: "WELCOME TO CODEFOLIO",
                title: "Your account is verified!",
                intro: `Welcome, ${user.name}!`,
                paragraphs: [
                    "Your email address has been successfully verified.",
                    "You can now log in to CodeFolio and start building your developer portfolio."
                ],
                note: "Thank you for joining CodeFolio. Build. Showcase. Grow."
            });
        } catch (emailError) {
            // Verification remains successful even if the welcome email fails.
            console.error(
                "Welcome Email Error:",
                emailError.message
            );
        }

        return res.status(200).json({
            success: true,
            message: "Email verified successfully. You can now log in.",
        });

    } catch (error) {
        console.error("Email Verification Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to verify email. Please try again.",
        });
    }
};


// RESEND VERIFICATION OTP
const resendVerificationOTP = async (req, res) => {
    try {
        const { email } = req.body || {};

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Please provide your email address",
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        const user = await User.findOne({ email: cleanEmail });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Account not found. Please register first.",
            });
        }

        if (user.isEmailVerified !== false) {
            return res.status(400).json({
                success: false,
                message: "This email address is already verified.",
            });
        }

        if (user.emailVerificationLastSentAt) {
            const elapsed =
                Date.now() - user.emailVerificationLastSentAt.getTime();

            if (elapsed < OTP_RESEND_COOLDOWN_MS) {
                const remainingSeconds = Math.ceil(
                    (OTP_RESEND_COOLDOWN_MS - elapsed) / 1000
                );

                return res.status(429).json({
                    success: false,
                    message: `Please wait ${remainingSeconds} seconds before requesting another code.`,
                    remainingSeconds,
                });
            }
        }

        await sendVerificationOTP(user);

        return res.status(200).json({
            success: true,
            message: "A new verification code has been sent to your email.",
        });

    } catch (error) {
        console.error("Resend OTP Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send verification code. Please try again later.",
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

        if (user.isEmailVerified === false) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email address before logging in.",
                requiresEmailVerification: true,
                email: user.email,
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
                isEmailVerified: user.isEmailVerified,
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

        const successMessage =
            "If an account exists with this email, a password reset link will be sent.";

        if (!user) {
            return res.status(200).json({
                success: true,
                message: successMessage,
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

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
    verifyEmailOTP,
    resendVerificationOTP,
    loginUser,
    forgotPassword,
    resetPassword,
    changePassword,
};
